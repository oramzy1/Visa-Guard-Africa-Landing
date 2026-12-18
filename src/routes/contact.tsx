import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Building2, Mail, Phone, Send, Facebook, Instagram, Share2 } from "lucide-react";
import { CONTACT_LIMITS, sendContactMessage } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact - Visa Guard Africa" },
      {
        name: "description",
        content:
          "Connect with our team for support, partnerships and questions about safer visa support.",
      },
    ],
  }),
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  // State updates too late to stop a fast double click, so lock synchronously.
  const sending = useRef(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;

    const form = e.currentTarget;
    const fields = new FormData(form);
    const value = (name: string) => String(fields.get(name) ?? "");

    setStatus("sending");
    setError(null);
    try {
      const result = await sendContactMessage({
        data: {
          name: value("name"),
          company: value("company"),
          email: value("email"),
          subject: value("subject"),
          message: value("message"),
        },
      });
      if (result.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      setError(
        result.reason === "invalid"
          ? "Please check your details and try again."
          : "We could not send your message. Please try again, or email support@visaguardafrica.com.",
      );
    } catch {
      setError(
        "We could not send your message. Please check your connection, or email support@visaguardafrica.com.",
      );
    } finally {
      sending.current = false;
    }
    setStatus("idle");
  };

  return (
    <PageLayout>
      <section className="bg-hero-cream">
        <div className="mx-auto mt-4 max-w-7xl px-6 py-15 md:py-15">
          <span className="inline-flex mt-4 items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-primary">
            • Contact Us
          </span>
          <h1 className="mt-5 text-3xl tracking-tight text-balance font-extrabold md:text-5xl">
            Need Help or <span className="italic-serif text-primary">Support?</span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground text-sm md:text-sm">
            Connect With Our Team For Platform Support, Partnership Opportunities, Or Questions
            About Safer Visa Support And Travel Protection Services.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-[360px_1fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-border bg-background p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Our Company</h3>
              </div>
              <p className="mt-3 text-sm font-semibold">Visa Guard Africa Technologies Limited</p>
              <p className="mt-2 text-sm text-muted-foreground">
                We connect travellers with independent visa professionals. We do not issue visas,
                process visa applications or guarantee visa approvals.
              </p>
              <Link
                to="/about"
                className="mt-3 inline-block text-sm font-semibold text-primary underline underline-offset-2"
              >
                About us: who we are and what we do
              </Link>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Email Us</h3>
              </div>
              <a
                href="mailto:support@visaguardafrica.com"
                className="mt-3 block text-sm text-muted-foreground hover:text-primary"
              >
                support@visaguardafrica.com
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Call Center</h3>
              </div>
              <a
                href="tel:+2349015663101"
                className="mt-3 block text-sm text-muted-foreground hover:text-primary"
              >
                +234 901 566 3101
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <h3 className="font-bold">Our Social Handles</h3>
              <div className="mt-3 flex gap-3">
                {[Facebook, Instagram, Share2].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            onChange={() => {
              if (status === "sent") setStatus("idle");
            }}
            className="rounded-2xl border border-border bg-accent/30 p-8"
          >
            <h2 className="text-2xl font-bold">Send Us a Message</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full Name">
                <input
                  name="name"
                  required
                  maxLength={CONTACT_LIMITS.name}
                  autoComplete="name"
                  placeholder="e.g. Alex Chen"
                  className="input"
                />
              </Field>
              <Field label="Company">
                <input
                  name="company"
                  maxLength={CONTACT_LIMITS.company}
                  autoComplete="organization"
                  placeholder="Company name (optional)"
                  className="input"
                />
              </Field>
            </div>
            <Field label="Email Address" className="mt-5">
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="alex@company.com"
                className="input"
              />
            </Field>
            <Field label="Subject of Inquiry" className="mt-5">
              <select name="subject" required defaultValue="" className="input">
                <option value="" disabled>
                  Subject
                </option>
                <option>Platform Support</option>
                <option>Partnership</option>
                <option>General</option>
              </select>
            </Field>
            <Field label="Your Message" className="mt-5">
              <textarea
                name="message"
                required
                maxLength={CONTACT_LIMITS.message}
                rows={5}
                placeholder="How can we help you?"
                className="input resize-none"
              />
            </Field>
            {error && (
              <p
                role="alert"
                className="mt-5 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
              >
                {error}
              </p>
            )}
            {status === "sent" && (
              <p
                role="status"
                className="mt-5 rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm text-primary"
              >
                Thank you. Your message has been sent and our team will reply by email.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
            >
              {status === "sending" ? (
                "Sending…"
              ) : (
                <>
                  Send Now <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      <style>{`.input{width:100%;height:48px;border-radius:10px;border:1px solid var(--border);background:var(--background);padding:0 14px;font-size:14px;outline:none}.input:focus{border-color:var(--primary)}textarea.input{height:auto;padding:14px;}`}</style>
    </PageLayout>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-foreground/70">
        {label}
      </span>
      {children}
    </label>
  );
}
