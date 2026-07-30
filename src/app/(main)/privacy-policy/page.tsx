import React from "react";
import PageHero from "@/components/shared/PageHero";
import { Shield } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Techglaz Labs",
  description:
    "Learn how Techglaz Labs Pvt Ltd collects, uses, and discloses your personal information when you visit techglaz.tech.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [{ label: "Privacy Policy" }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        title="Privacy Policy"
        breadcrumbs={breadcrumbs}
        subtitle="Understand how we collect, use, and protect your information at Techglaz Labs."
      />

      <section className="py-16 sm:py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Intro card */}
          <div className="flex items-start gap-4 bg-blue-50 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 rounded-2xl p-6 mb-10">
            <span className="p-2 bg-brand-blue-deep rounded-xl shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Your Privacy Matters
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                This Privacy Policy explains how we collect, use, and disclose your information —
                including personal information — when you visit our website{" "}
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

            {/* Legal basis */}
            <div>
              <p>
                The following privacy terms and conditions establish a binding contract as per the
                provisions and rules under the Information Technology Act (IT Act) of 2000, by and
                between the operator of the website, being Techglaz Labs Pvt Ltd, a company duly
                incorporated under the provisions of the Companies Act, 1956 (hereinafter referred to
                as <strong className="text-slate-800 dark:text-slate-200">&apos;Company&apos;</strong>)
                and You.
              </p>
              <p className="mt-4">
                When this privacy policy mentions{" "}
                <strong className="text-slate-800 dark:text-slate-200">
                  &quot;Techglaz Labs Pvt Ltd (techglaz.tech)&quot;
                </strong>
                , <strong className="text-slate-800 dark:text-slate-200">&quot;we&quot;</strong>,{" "}
                <strong className="text-slate-800 dark:text-slate-200">&quot;our&quot;</strong> or{" "}
                <strong className="text-slate-800 dark:text-slate-200">&quot;us&quot;</strong>, it
                refers to Techglaz Labs Pvt Ltd, the company responsible for your information under
                this privacy policy.
              </p>
            </div>

            {/* Summary */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                Policy Summary
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  We may collect some information about you as described in this policy, but you have
                  choices about how much you share.
                </li>
                <li>
                  We do not knowingly collect information from children under 13 years of age — on the
                  website, in person, by mail, or by any other means.
                </li>
                <li>
                  We will not sell your personal information but may share such information with our
                  vendors and clients in connection with providing services.
                </li>
                <li>
                  If we use a third party to assist us, they will be bound to protect your information.
                </li>
                <li>
                  We may collect, use, and share aggregated, anonymous information about our users.
                </li>
              </ul>
              <p className="mt-4">
                Please read the entire privacy policy carefully. Whenever you access or use our website,
                it signifies that you have given your consent to the collection and use of your
                information.
              </p>
              <p className="mt-4">
                To access and use the website as well as services, you must agree to our privacy terms
                and terms and conditions posted on the website. Users and organizations with permission
                to use our service are considered{" "}
                <strong className="text-slate-800 dark:text-slate-200">&apos;Registered Users.&apos;</strong>{" "}
                You may view parts of the website even if you are not a registered user. This privacy
                policy applies to the Company&apos;s collection, use, and disclosure of Personal
                Information from registered users, as well as from users who just visit the site.
              </p>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-500 italic">
                Please note: this privacy policy is subject to our Terms &amp; Conditions and can be
                changed or modified by us at any time without prior notification.
              </p>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 1 */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                1. What Information Do We Collect and Why?
              </h2>
              <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Information you provide while using our service
              </p>
              <ul className="list-disc pl-5 space-y-3">
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Personal Information:</strong>{" "}
                  Information required to access our website — including your name, address, phone number,
                  email ID, and any other general non-public information associated with or linked to the
                  preceding data.
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Non-Personal Information:</strong>{" "}
                  Information provided through live chat or customer support. When you speak to one of our
                  representatives or send us an email, you may be asked to provide your contact information
                  and a summary of the problem to help us resolve the issue.
                </li>
                <li>
                  Our registered customers may also acquire a login ID and password to access the site for
                  further use, and those records may be linked with each registered user&apos;s account
                  profile within our system.
                </li>
                <li>
                  We also collect information you voluntarily offer when participating in competitions or
                  collaborating with us, including your personal information such as age, birthday, gender,
                  or other demographic data.
                </li>
              </ul>

              <p className="font-semibold text-slate-700 dark:text-slate-300 mt-6 mb-2">
                Information collected when you buy something from our website
              </p>
              <ul className="list-disc pl-5 space-y-3">
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">IP Address:</strong> When you
                  browse our website, we automatically collect your computer&apos;s internet protocol (IP)
                  address to help us learn about your browser and operating system and serve you a better
                  experience.
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Email Marketing (if applicable):</strong>{" "}
                  With your permission, we may send you emails about our store, new products, and other
                  updates.
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Comments:</strong> When users
                  leave comments on our website or social media platforms, we gather their account handles
                  and details including their names and any other information provided.
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Testimonials:</strong> Users may
                  provide testimonials or reviews about our products and services with their permission.
                  These will be used on our website{" "}
                  <a
                    href="https://techglaz.tech"
                    className="text-brand-blue-steel underline underline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    techglaz.tech
                  </a>{" "}
                  along with the name of the organization or person for promotional purposes.
                </li>
              </ul>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 2 */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                2. Use and Disclosure of Gathered Information
              </h2>
              <p>
                The Company uses information gathered from the website and services in several ways as
                outlined in this privacy policy. We utilize both personal and non-personal information
                while surveying ways of upgrading the site and services. In restricted conditions, we
                may reveal assembled data, including Personal Information, to explicit third parties
                regarding offering services or as legally necessary. We will not involve or uncover
                accumulated data in ways not described in this policy, except as legally required.
              </p>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 3 */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                3. Information Collection Upon Transactions
              </h2>
              <ul className="list-disc pl-5 space-y-3">
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Payment Transaction Information:</strong>{" "}
                  We may collect information related to your payment transactions, including item name,
                  payment instrument type, date and time, payment amount, charge amount, card number, card
                  expiration date, cardholder name (if provided), and other details associated with
                  transactions such as name, phone, address, country, state, city, and postal code.
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Third-Party Widgets:</strong>{" "}
                  Some of our services contain widgets and social media features, such as a Facebook button.
                  You decide if you would like to engage with these. These widgets and features may collect
                  your IP address and the page you are visiting, and may set a cookie to enable the feature
                  to function properly. Your interaction with these features is governed by the organization
                  providing them.
                </li>
                <li>
                  <strong className="text-slate-700 dark:text-slate-300">Marketing:</strong> If we ask for
                  your personal information for a secondary reason, like marketing, we will either ask you
                  directly for your expressed consent or provide you with an opportunity to opt out.
                </li>
              </ul>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Section 4 */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                4. How We Use the Data We Gather
              </h2>
              <p className="mb-4">
                We use, store, and process the data we gather about you to provide, maintain, and develop
                our services. This enables us to create and keep a safer, trusted environment for both
                parties and to meet our legal obligations.
              </p>

              <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                To provide, improve, and develop our services:
              </p>
              <ul className="list-disc pl-5 space-y-2 mb-4">
                <li>Operate, safeguard, and streamline services and user experience.</li>
                <li>Enable users to access and use services.</li>
                <li>
                  Provide client services — resolve technical issues, answer queries, and further improve
                  services.
                </li>
                <li>
                  If you provide us with your contact information, we may process it for fraud detection
                  and prevention and to fulfil any purpose you authorize at the time of data collection.
                  We may also contact you about your account, feedback, or this policy.
                </li>
              </ul>

              <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                To create and keep a safer, trusted environment:
              </p>
              <ul className="list-disc pl-5 space-y-2 mb-4">
                <li>Conduct security reviews and risk assessments.</li>
                <li>
                  Identify and prevent harmful activities such as spam, abuse, and security incidents.
                </li>
                <li>Enforce our agreements.</li>
                <li>Comply with our legal obligations.</li>
              </ul>

              <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                To provide, personalize, and improve our marketing:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Send you marketing, advertising, and promotional messages and other information based on
                  your interests and preferences, including via social media platforms such as Facebook and
                  Google.
                </li>
                <li>Personalize and improve our advertising.</li>
              </ul>
            </div>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* Contact */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions or concerns about this Privacy Policy or our data practices,
                please contact us:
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
