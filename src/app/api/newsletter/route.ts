import { getNewsletterProvider } from "@/lib/forms/providers";
import { newsletterSchema } from "@/lib/forms/schemas";
import { handleFormPost } from "@/lib/forms/server";

/** POST /api/newsletter — mail guide bar and quiz e-mail step. Other methods: 405 (Next.js). */
export async function POST(request: Request) {
  return handleFormPost(request, {
    route: "api/newsletter",
    schema: newsletterSchema,
    send: (data) => getNewsletterProvider().subscribe(data),
  });
}
