import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the MyBigFatIndianWedding privacy policy. Learn how we collect, use, and protect your personal information on our South Asian wedding vendor marketplace.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="px-4 py-16 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: February 16, 2026
        </p>
        <Separator className="my-8" />

        <div className="prose prose-neutral max-w-none space-y-8 text-muted-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_strong]:text-foreground">
          <section>
            <p>
              MyBigFatIndianWedding (&quot;we,&quot; &quot;our,&quot; or
              &quot;us&quot;) operates the mybigfatindianwedding.com website and
              related services (collectively, the &quot;Platform&quot;). This
              Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you visit our Platform.
            </p>
            <p>
              Please read this policy carefully. By accessing or using our
              Platform, you agree to the collection and use of information in
              accordance with this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">1. Information We Collect</h2>

            <h3 className="mt-4 text-lg font-semibold">
              Personal Information You Provide
            </h3>
            <p>
              We may collect personal information that you voluntarily provide
              when you:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Create an account (name, email address, phone number, password)
              </li>
              <li>
                Complete your profile (wedding date, location, budget, cultural
                preferences)
              </li>
              <li>
                Submit a vendor listing (business name, address, services,
                pricing, portfolio images)
              </li>
              <li>Request quotes or contact vendors</li>
              <li>Leave reviews or ratings</li>
              <li>Subscribe to our newsletter</li>
              <li>Contact our support team</li>
              <li>
                Make a payment (payment information is processed securely by our
                third-party payment processor, Stripe)
              </li>
            </ul>

            <h3 className="mt-4 text-lg font-semibold">
              Information Collected Automatically
            </h3>
            <p>
              When you access our Platform, we automatically collect certain
              information, including:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Device information (browser type, operating system, device type)
              </li>
              <li>IP address and approximate geographic location</li>
              <li>
                Usage data (pages visited, time spent, click patterns, search
                queries)
              </li>
              <li>Referring URLs and exit pages</li>
              <li>
                Information collected through cookies, pixel tags, and similar
                technologies
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>Provide, maintain, and improve our Platform</li>
              <li>Create and manage your account</li>
              <li>Connect couples with relevant wedding vendors</li>
              <li>Process quote requests and facilitate communication</li>
              <li>Process payments and subscriptions</li>
              <li>Send transactional emails (confirmations, quotes, updates)</li>
              <li>
                Send marketing communications (with your consent, which you can
                withdraw at any time)
              </li>
              <li>Display relevant vendor recommendations and search results</li>
              <li>
                Analyze usage patterns to improve our services and user
                experience
              </li>
              <li>Detect, prevent, and address fraud and security issues</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. How We Share Your Information
            </h2>
            <p>
              We do not sell your personal information. We may share your
              information in the following circumstances:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <strong>With Vendors/Couples:</strong> When you submit a quote
                request, your event details and contact information are shared
                with the relevant vendor(s). Vendor profiles and reviews are
                publicly visible.
              </li>
              <li>
                <strong>Service Providers:</strong> We share information with
                third-party service providers who perform services on our behalf,
                including hosting (Vercel), payment processing (Stripe),
                analytics, and email delivery.
              </li>
              <li>
                <strong>Legal Requirements:</strong> We may disclose information
                if required by law, regulation, or legal process, or if we
                believe disclosure is necessary to protect our rights, your
                safety, or the safety of others.
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger,
                acquisition, or sale of assets, your information may be
                transferred as part of that transaction.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. Cookies and Tracking Technologies
            </h2>
            <p>We use cookies and similar technologies to:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Keep you signed in and remember your preferences
              </li>
              <li>Understand how you use our Platform</li>
              <li>Analyze traffic and usage patterns</li>
              <li>Deliver relevant content and recommendations</li>
            </ul>
            <p>
              You can control cookies through your browser settings. Disabling
              certain cookies may affect the functionality of our Platform. We
              use essential cookies (required for the Platform to function),
              analytics cookies (to understand usage), and preference cookies (to
              remember your settings).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational security
              measures to protect your personal information, including:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>Encryption of data in transit (HTTPS/TLS)</li>
              <li>Encryption of sensitive data at rest</li>
              <li>
                Secure authentication through Supabase with row-level security
              </li>
              <li>Regular security audits and monitoring</li>
              <li>
                Payment information processed by PCI DSS-compliant Stripe — we
                never store your full credit card details
              </li>
            </ul>
            <p>
              While we strive to use commercially acceptable means to protect
              your information, no method of transmission over the Internet or
              electronic storage is 100% secure. We cannot guarantee absolute
              security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">6. Your Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding
              your personal information:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <strong>Access:</strong> Request a copy of the personal
                information we hold about you.
              </li>
              <li>
                <strong>Correction:</strong> Request correction of inaccurate or
                incomplete information.
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your personal
                information, subject to certain exceptions.
              </li>
              <li>
                <strong>Portability:</strong> Request your data in a portable
                format.
              </li>
              <li>
                <strong>Opt-Out:</strong> Unsubscribe from marketing
                communications at any time using the link in our emails.
              </li>
              <li>
                <strong>Do Not Sell (California Residents):</strong> We do not
                sell personal information. California residents have additional
                rights under the CCPA, including the right to know what
                information is collected and the right to request deletion.
              </li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at
              privacy@mybigfatindianwedding.com. We will respond to your request
              within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">7. Data Retention</h2>
            <p>
              We retain your personal information for as long as your account is
              active or as needed to provide you services. If you close your
              account, we will delete or anonymize your information within 90
              days, except where we need to retain it for legal, tax, or
              compliance purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">8. Children&apos;s Privacy</h2>
            <p>
              Our Platform is not intended for individuals under the age of 18.
              We do not knowingly collect personal information from children. If
              we learn we have collected information from a child under 18, we
              will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any material changes by posting the new policy on
              this page and updating the &quot;Last updated&quot; date. We
              encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">10. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or our data
              practices, please contact us at:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Email:{" "}
                <a
                  href="mailto:privacy@mybigfatindianwedding.com"
                  className="text-primary hover:underline"
                >
                  privacy@mybigfatindianwedding.com
                </a>
              </li>
              <li>
                Contact form:{" "}
                <a href="/contact" className="text-primary hover:underline">
                  mybigfatindianwedding.com/contact
                </a>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
