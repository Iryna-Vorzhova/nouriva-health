/**
 * Browser helper: sends a form to one of our API routes. It never throws.
 * Validate with the Zod schema from `./schemas` before you call it.
 */

export type FormEndpoint = "/api/newsletter" | "/api/booking";

export type SubmitResult =
  { ok: true } | { ok: false; errors: Record<string, string>; message: string };

export const networkErrorMessage = "Nie udało się wysłać. Sprawdź połączenie i spróbuj ponownie.";

const serverErrorMessage = "Coś poszło nie tak. Spróbuj ponownie za chwilę.";

export async function submitForm<T>(url: FormEndpoint, data: T): Promise<SubmitResult> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    return { ok: false, errors: {}, message: networkErrorMessage };
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // Not JSON (for example a proxy error page). Handled below.
  }

  if (response.ok && isRecord(body) && body.ok === true) return { ok: true };

  const errors =
    isRecord(body) && isRecord(body.errors)
      ? Object.fromEntries(
          Object.entries(body.errors).filter(
            (entry): entry is [string, string] => typeof entry[1] === "string",
          ),
        )
      : {};
  const message =
    isRecord(body) && typeof body.message === "string" && body.message
      ? body.message
      : serverErrorMessage;
  return { ok: false, errors, message };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
