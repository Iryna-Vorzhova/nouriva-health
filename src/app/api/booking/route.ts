import { getBookingProvider } from "@/lib/forms/providers";
import { bookingSchema } from "@/lib/forms/schemas";
import { handleFormPost } from "@/lib/forms/server";

/** POST /api/booking — the booking form on /umow-konsultacje. Other methods: 405 (Next.js). */
export async function POST(request: Request) {
  return handleFormPost(request, {
    route: "api/booking",
    schema: bookingSchema,
    send: (data) => getBookingProvider().book(data),
  });
}
