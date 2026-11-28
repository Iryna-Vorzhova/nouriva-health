/**
 * Shared POST handler for the form API routes (server only).
 * JSON only, body size limit, honeypot, Zod validation, provider call.
 * Never logs personal data: only the route, the reason and the status.
 */

import type { z } from "zod";
import type { ProviderResult } from "./providers";
import { honeypotField, validateForm, type FieldErrors } from "./schemas";

/** Largest accepted body. The booking form with a 1000-character message fits easily. */
export const maxBodyBytes = 16 * 1024;

type FormResponse = { ok: true } | { ok: false; errors: FieldErrors; message: string };

const messages = {
  invalid: "Popraw zaznaczone pola i spróbuj ponownie.",
  badRequest: "Nie udało się odczytać formularza. Odśwież stronę i spróbuj ponownie.",
  tooLarge: "Formularz jest za duży.",
  rejected: "Nie udało się wysłać formularza.",
  failed: "Coś poszło nie tak. Spróbuj ponownie za chwilę.",
};

function reply(body: FormResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Logs the reason (field names only, never values) and sends the error response. */
function fail(
  route: string,
  status: number,
  reason: string,
  message: string,
  errors: FieldErrors = {},
) {
  const fields = Object.keys(errors);
  console.warn(
    `[${route}] ${status} ${reason}${fields.length > 0 ? ` fields=${fields.join(",")}` : ""}`,
  );
  return reply({ ok: false, errors, message }, status);
}

export async function handleFormPost<S extends z.ZodType>(
  request: Request,
  {
    route,
    schema,
    send,
  }: {
    route: string;
    schema: S;
    send: (data: z.output<S>) => Promise<ProviderResult>;
  },
) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return fail(route, 415, "not json", messages.badRequest);
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > maxBodyBytes) return fail(route, 413, "too large", messages.tooLarge);

  // Content-Length can be missing or wrong (chunked body), so count the real bytes too.
  const text = await readLimited(request, maxBodyBytes);
  if (text === "too-large") return fail(route, 413, "too large", messages.tooLarge);
  if (text === null) return fail(route, 400, "unreadable body", messages.badRequest);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(route, 400, "bad json", messages.badRequest);
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return fail(route, 400, "not an object", messages.badRequest);
  }

  const honeypot = (body as Record<string, unknown>)[honeypotField];
  if (honeypot !== undefined && honeypot !== "") {
    return fail(route, 400, "honeypot filled", messages.rejected);
  }

  const result = validateForm(schema, body);
  if (!result.success) return fail(route, 400, "invalid", messages.invalid, result.errors);

  try {
    const sent = await send(result.data);
    if (!sent.ok) return fail(route, 502, "provider failed", sent.message ?? messages.failed);
  } catch (error) {
    console.error(`[${route}] provider error:`, error instanceof Error ? error.message : error);
    return reply({ ok: false, errors: {}, message: messages.failed }, 500);
  }

  return reply({ ok: true }, 200);
}

/** Reads the body as text, but stops after `limit` bytes. */
async function readLimited(request: Request, limit: number): Promise<string | null | "too-large"> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return "too-large";
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}
