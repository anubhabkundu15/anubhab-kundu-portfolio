import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(255, "Email is too long")
  .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
    message: "Enter a valid email address",
  });

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: emailSchema,
  organization: z.string().trim().max(150, "Organization is too long").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message is too short")
    .max(5000, "Message is too long"),
  // Honeypot: real visitors never fill this in, so a bot that does is dropped.
  website: z.string().max(0).optional(),
});

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return Response.json({ error: "That message could not be read." }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(raw);
        if (!parsed.success) {
          return Response.json(
            { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." },
            { status: 400 },
          );
        }

        const { name, email, organization, message, website } = parsed.data;
        if (website) {
          // Automated submission: report success without storing it.
          return Response.json({ ok: true }, { status: 201 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin.from("contact_submissions").insert({
          name,
          email,
          organization: organization?.trim() ? organization.trim() : null,
          message,
        });

        if (error) {
          console.error("contact submission could not be stored", error);
          return Response.json(
            { error: "Your message could not be saved. Please try again." },
            { status: 500 },
          );
        }

        return Response.json({ ok: true }, { status: 201 });
      },
    },
  },
});
