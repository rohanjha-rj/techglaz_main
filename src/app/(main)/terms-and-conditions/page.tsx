import React from "react";
import PageHero from "@/components/shared/PageHero";
import { FileText } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Techglaz Labs",
  description:
    "Read the Terms and Conditions for demo class bookings and use of services offered by Techglaz Labs Pvt Ltd at techglaz.tech.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  const breadcrumbs = [{ label: "Terms & Conditions" }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        title="Terms & Conditions"
        breadcrumbs={breadcrumbs}
        subtitle="Please read these terms carefully before booking a demo class or using our services."
      />

      <section className="py-16 sm:py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Intro card */}
          <div className="flex items-start gap-4 bg-blue-50 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 rounded-2xl p-6 mb-10">
            <span className="p-2 bg-brand-blue-deep rounded-xl shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Techglaz Labs Terms &amp; Conditions
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                These terms and conditions govern your relationship with Techglaz Labs Pvt Ltd
                and are applicable whenever you book a demo class or use any service provided via{" "}
                <a
                  href="https://techglaz.tech"
                  className="text-brand-blue-steel underline underline-offset-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  techglaz.tech
                </a>
                .
              </p>
            </div>
          </div>

          <div className="space-y-10 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">

            {/* Section 1 — Demo Class Booking T&C */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                What are the Terms &amp; Conditions for Demo Class Bookings at Techglaz Labs?
              </h2>

              <p>
                Users hereby authorize and give consent to Techglaz Labs Pvt Ltd to send the user,
                either through itself or through any third-party service provider, from time to time
                various information / alerts / messages or calls or commercial communication, and other
                services on the aforesaid listed telephone numbers, whether these numbers are registered
                with the National Do Not Call Registry / listed in the National Customer Preference
                Register or not.
              </p>

              <p className="mt-4">
                Users also confirm that by receiving any such messages / calls, the user will not hold
                Techglaz Labs and its third-party service provider liable / institute a complaint under
                the Telecom Commercial Communications Customer Preference (TRAI) Regulations, 2010, or
                such other applicable regulations including any amendment thereof, as may be applicable
                from time to time.
              </p>

              <p className="mt-4">
                This service will be{" "}
                <strong className="text-slate-800 dark:text-slate-200">auto-renewed every month</strong>.
                If you wish to stop this service, please write an email to{" "}
                <a
                  href="mailto:manager@techglaz.com"
                  className="text-brand-blue-steel underline underline-offset-2"
                >
                  manager@techglaz.com
                </a>
                .
              </p>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 2 — General Usage */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                General Usage Terms
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  By accessing{" "}
                  <a
                    href="https://techglaz.tech"
                    className="text-brand-blue-steel underline underline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    techglaz.tech
                  </a>
                  , you agree to be bound by these terms and all applicable laws and regulations.
                </li>
                <li>
                  If you do not agree with any part of these terms, you may not access or use the
                  services offered on this website.
                </li>
                <li>
                  Techglaz Labs Pvt Ltd reserves the right to update or modify these terms at any time
                  without prior notice. Continued use of the website after such changes constitutes your
                  acceptance of the new terms.
                </li>
                <li>
                  All content, trademarks, logos, and intellectual property on this website are the
                  exclusive property of Techglaz Labs Pvt Ltd and may not be reproduced or used without
                  written permission.
                </li>
              </ul>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 3 — Contact */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                Contact Us
              </h2>
              <p>
                For any queries related to these Terms &amp; Conditions, please reach out to us:
              </p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Website:</strong>{" "}
                  <a
                    href="https://techglaz.tech"
                    className="text-brand-blue-steel underline underline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    techglaz.tech
                  </a>
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Email:</strong>{" "}
                  <a
                    href="mailto:manager@techglaz.com"
                    className="text-brand-blue-steel underline underline-offset-2"
                  >
                    manager@techglaz.com
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
                Last updated: July 2026
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
