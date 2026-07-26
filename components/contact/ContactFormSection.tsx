"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/data/site";
import { trackEmailClick } from "@/lib/analytics";

export function ContactFormSection() {
  return (
    <section id="contact-form" className="scroll-mt-[calc(var(--header-height)+1rem)] bg-soft-muted py-16 text-[#190b35] sm:py-20">
      <div className="container-px mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="#client-intake"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet transition hover:text-[#6d28d9]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to survey
          </Link>
          <h2 className="heading-section text-balance">Open Contact Form</h2>
          <p className="mt-5 text-body">
            If you prefer not to use the survey, send your details here and our team will respond with a practical next
            step for your payment program.
          </p>
          <p className="mt-3 text-sm font-semibold text-[#3d3157]/65">
            You can also email us at{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              onClick={() => trackEmailClick("contact_form_section")}
              className="font-bold text-violet hover:text-[#6d28d9]"
            >
              {site.contactEmail}
            </a>
          </p>
          <div className="mt-8 rounded-[2rem] border border-violet/14 bg-white p-6 shadow-[0_16px_50px_rgba(124,58,237,0.1)] sm:p-8">
            <ContactForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
