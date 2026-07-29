import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { readFile } from "node:fs/promises";
import { sql } from "~/db";

const getBusinessName = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const cfg = JSON.parse(await readFile("site.json", "utf8")) as {
      businessName?: string;
    };
    return cfg.businessName?.trim() ?? "Autonomi";
  } catch {
    return "Autonomi";
  }
});

const submitContactForm = createServerFn({ method: "POST" }).handler(
  async (formData: { name: string; email: string; message: string }) => {
    try {
      await sql()`
        CREATE TABLE IF NOT EXISTS contact_submissions (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ DEFAULT NOW()
        )
      `;
      await sql()`
        INSERT INTO contact_submissions (name, email, message)
        VALUES (${formData.name}, ${formData.email}, ${formData.message})
      `;
      return { success: true as const };
    } catch (error) {
      return {
        success: false as const,
        error: error instanceof Error ? error.message : "An unknown error occurred",
      };
    }
  },
);

export const Route = createFileRoute("/")({
  loader: () => getBusinessName(),
  component: Home,
});

/* -------------------------------------------------------------------------- */
/*  Data / constants                                                          */
/* -------------------------------------------------------------------------- */

const useCases = [
  {
    title: "AP / AR Automation",
    description:
      "Autonomous agents process invoices, match purchase orders, route approvals, and reconcile payments — eliminating hours of manual data entry and reducing payment errors.",
    outcome: "Process invoices 10× faster with 90% fewer errors",
    icon: InvoiceIcon,
  },
  {
    title: "Financial Reconciliation",
    description:
      "AI agents continuously reconcile transactions across bank feeds, ERPs, and sub-ledgers. Discrepancies are flagged instantly — no more end-of-month fire drills.",
    outcome: "Continuous reconciliation, zero month-end surprises",
    icon: ReconciliationIcon,
  },
  {
    title: "Audit Trail Verification",
    description:
      "Every change, every approval, every decision is logged and traceable. Our agents verify the completeness of audit trails so your team passes reviews with confidence.",
    outcome: "Audit-ready records, always",
    icon: AuditIcon,
  },
];

const steps = [
  {
    step: "01",
    title: "Connect",
    description:
      "We integrate with your existing ERPs, CRMs, and payment platforms — NetSuite, SAP, Workday, Stripe, and more. No rip-and-replace.",
  },
  {
    step: "02",
    title: "Configure",
    description:
      "We build AI agents tailored to your exact workflows — approval chains, reconciliation rules, exception handling. Every agent reflects how your team actually works.",
  },
  {
    step: "03",
    title: "Deploy",
    description:
      "Agents run autonomously, 24/7, with human-in-the-loop guardrails for exceptions. Your team monitors via dashboards and steps in only when their judgment matters.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

function Home() {
  const businessName = Route.useLoaderData();
  return (
    <div className="min-h-dvh">
      <Nav name={businessName} />
      <Hero />
      <Problem />
      <UseCasesSection />
      <HowItWorks />
      <SocialProof />
      <Contact />
      <Footer name={businessName} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Nav                                                                       */
/* -------------------------------------------------------------------------- */

function Nav({ name }: { name: string }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="text-xl font-bold tracking-tight text-indigo-900">
          {name}
        </a>
        <a
          href="#contact"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Book a Demo
        </a>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 pt-20 text-center">
      {/* Subtle background texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white" />

      <div className="relative z-10 max-w-3xl">
        <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium tracking-wide text-indigo-700">
          Enterprise AI Automation
        </span>

        <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          Autonomous AI agents
          <br />
          for your{" "}
          <span className="text-indigo-700">finance back-office</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-600 sm:text-xl">
          We build AI that runs your AP/AR, reconciliation, and audit workflows —
          so your team stops pushing paper and starts driving strategy.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="w-full rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md sm:w-auto"
          >
            Book a Demo
          </a>
          <a
            href="#how-it-works"
            className="w-full rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50 sm:w-auto"
          >
            How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Problem / Value                                                           */
/* -------------------------------------------------------------------------- */

function Problem() {
  return (
    <section className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Finance teams waste hundreds of hours on work AI can do
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Manual AP/AR processing, end-of-month reconciliation, and audit
            preparation consume your best people. Our autonomous agents execute
            these workflows with precision — freeing your team for the
            strategic decisions that actually move the business forward.
          </p>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {[
            { value: "70%", label: "reduction in manual AP processing time" },
            { value: "90%", label: "fewer reconciliation discrepancies" },
            { value: "24/7", label: "continuous audit trail monitoring" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-indigo-700">{stat.value}</p>
              <p className="mt-2 text-sm font-medium text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Use Cases                                                                 */
/* -------------------------------------------------------------------------- */

function UseCasesSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Purpose-built for finance operations
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Each agent is designed for a specific, high-impact workflow — tested
            in production with mid-market and enterprise finance teams.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {useCases.map((uc) => (
            <div
              key={uc.title}
              className="group rounded-2xl border border-gray-200 bg-white p-8 transition-shadow hover:shadow-lg"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <uc.icon />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{uc.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {uc.description}
              </p>
              <div className="mt-4 rounded-lg border border-indigo-100 bg-indigo-50/50 px-4 py-3">
                <p className="text-sm font-semibold text-indigo-800">
                  {uc.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  How It Works                                                              */
/* -------------------------------------------------------------------------- */

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            From integration to autonomous execution — we move fast without
            disrupting the systems you already trust.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              {/* Connecting line between cards (desktop) */}
              <div className="mb-6">
                <span className="text-sm font-bold tracking-widest text-indigo-400">
                  {s.step}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Social Proof                                                              */
/* -------------------------------------------------------------------------- */

function SocialProof() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          Trusted by forward-thinking finance teams
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              quote:
                "Autonomi's AP agent cut our invoice processing time by more than half. Our team now focuses on vendor relationships instead of data entry.",
              author: "Finance Director",
              industry: "Mid-Market Manufacturing",
            },
            {
              quote:
                "We eliminated two full days of month-end reconciliation. The agent catches discrepancies our team used to miss.",
              author: "VP of Finance",
              industry: "Enterprise SaaS",
            },
            {
              quote:
                "Our last audit was the smoothest we've ever had. Every transaction had a complete, verifiable trail.",
              author: "Corporate Controller",
              industry: "Financial Services",
            },
          ].map((t) => (
            <div
              key={t.quote.slice(0, 20)}
              className="rounded-2xl border border-gray-200 bg-white p-8 text-left"
            >
              <p className="text-sm leading-relaxed text-gray-600 italic">
                “{t.quote}”
              </p>
              <div className="mt-6 border-t border-gray-100 pt-4">
                <p className="text-sm font-semibold text-gray-900">
                  {t.author}
                </p>
                <p className="text-xs text-gray-400">{t.industry}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact / CTA                                                             */
/* -------------------------------------------------------------------------- */

function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    const result = await submitContactForm(data);

    if (result.success) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMessage(result.error ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-indigo-900 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to automate your back office?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-indigo-200">
            Tell us about your workflow. We'll show you what an autonomous agent
            can do — with a live demo tailored to your systems.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          {status === "success" ? (
            <div className="rounded-2xl bg-white/10 p-8 text-center backdrop-blur">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/30">
                <svg
                  className="h-7 w-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Thank you</h3>
              <p className="mt-2 text-indigo-200">
                We'll be in touch within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-indigo-200"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-1.5 block w-full rounded-lg border border-indigo-700 bg-indigo-800/50 px-4 py-3 text-white placeholder:text-indigo-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-indigo-200"
                >
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 block w-full rounded-lg border border-indigo-700 bg-indigo-800/50 px-4 py-3 text-white placeholder:text-indigo-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-indigo-200"
                >
                  What would you like to automate?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1.5 block w-full rounded-lg border border-indigo-700 bg-indigo-800/50 px-4 py-3 text-white placeholder:text-indigo-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Tell us about your workflow..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-indigo-900 shadow-sm transition-all hover:bg-indigo-50"
              >
                Schedule a Consultation
              </button>

              {status === "error" && (
                <p className="text-sm text-red-300 text-center">
                  {errorMessage}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#" className="transition-colors hover:text-gray-600">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-gray-600">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  SVG Icons                                                                 */
/* -------------------------------------------------------------------------- */

function InvoiceIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
      />
    </svg>
  );
}

function ReconciliationIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
      />
    </svg>
  );
}

function AuditIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
      />
    </svg>
  );
}
