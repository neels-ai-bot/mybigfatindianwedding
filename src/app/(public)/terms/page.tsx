import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the MyBigFatIndianWedding terms of service. Understand the rules and guidelines for using our South Asian wedding vendor marketplace.",
};

export default function TermsOfServicePage() {
  return (
    <div className="px-4 py-16 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: February 16, 2026
        </p>
        <Separator className="my-8" />

        <div className="prose prose-neutral max-w-none space-y-8 text-muted-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_strong]:text-foreground">
          <section>
            <h2 className="text-2xl font-bold">1. Acceptance of Terms</h2>
            <p>
              By accessing or using MyBigFatIndianWedding
              (&quot;mybigfatindianwedding.com,&quot; the &quot;Platform,&quot;
              &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you agree to
              be bound by these Terms of Service (&quot;Terms&quot;). If you do
              not agree to these Terms, do not use the Platform.
            </p>
            <p>
              We reserve the right to modify these Terms at any time. Material
              changes will be communicated via email or a notice on the
              Platform. Your continued use of the Platform after changes are
              posted constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. Account Registration and Responsibilities
            </h2>
            <p>
              To access certain features of the Platform, you must create an
              account. When creating an account, you agree to:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Provide accurate, current, and complete information during
                registration
              </li>
              <li>
                Maintain and promptly update your account information to keep it
                accurate
              </li>
              <li>
                Maintain the security of your password and accept responsibility
                for all activities under your account
              </li>
              <li>
                Immediately notify us of any unauthorized use of your account
              </li>
              <li>Not create more than one personal account</li>
              <li>
                Not transfer your account to another party without our written
                consent
              </li>
            </ul>
            <p>
              You must be at least 18 years old to create an account and use the
              Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">3. Vendor Terms</h2>
            <p>
              If you register as a vendor on the Platform, the following
              additional terms apply:
            </p>

            <h3 className="mt-4 text-lg font-semibold">
              3.1 Vendor Profiles and Listings
            </h3>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                You are responsible for the accuracy of all information in your
                vendor profile, including business name, services offered,
                pricing, portfolio images, and availability.
              </li>
              <li>
                You must have the legal right to offer the services you list on
                the Platform.
              </li>
              <li>
                Portfolio images must be your own work or used with proper
                permission. You retain ownership of your content but grant us a
                non-exclusive license to display it on the Platform.
              </li>
              <li>
                Misleading or fraudulent listings will be removed, and your
                account may be suspended or terminated.
              </li>
            </ul>

            <h3 className="mt-4 text-lg font-semibold">
              3.2 Vendor Subscriptions
            </h3>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Free vendor accounts are available with limited features.
                Paid subscription tiers (Basic, Premium, Elite) provide
                additional features as described on our Pricing page.
              </li>
              <li>
                Subscription fees are billed monthly. You authorize us to charge
                your payment method on a recurring basis.
              </li>
              <li>
                You may cancel your subscription at any time. Cancellation takes
                effect at the end of the current billing period. No refunds are
                provided for partial billing periods.
              </li>
              <li>
                We reserve the right to change subscription pricing with 30
                days notice.
              </li>
            </ul>

            <h3 className="mt-4 text-lg font-semibold">
              3.3 Quote Requests and Communication
            </h3>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                When you receive a quote request, you are expected to respond
                professionally and in a timely manner.
              </li>
              <li>
                All communication with couples should occur through the Platform
                or through professional channels. Harassment or inappropriate
                communication is strictly prohibited.
              </li>
              <li>
                Pricing provided in quotes should be accurate and honored for a
                reasonable period.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">4. Couple Terms</h2>
            <p>
              If you register as a couple (or individual planning a wedding) on
              the Platform, the following additional terms apply:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                The Platform is a marketplace that connects couples with
                vendors. We are not a party to any agreement between you and a
                vendor.
              </li>
              <li>
                Reviews must be honest, fair, and based on your actual
                experience. Fraudulent, defamatory, or retaliatory reviews are
                prohibited and will be removed.
              </li>
              <li>
                You are responsible for evaluating vendors and making your own
                booking decisions. We do not guarantee the quality, reliability,
                or performance of any vendor.
              </li>
              <li>
                When submitting a quote request, provide accurate event details
                to help vendors give you the most relevant pricing.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">5. Payments</h2>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                All payments on the Platform are processed securely by Stripe, a
                PCI DSS-compliant payment processor. We do not store your full
                credit card information.
              </li>
              <li>
                Vendor subscription payments are non-refundable except as
                required by applicable law.
              </li>
              <li>
                Any payment disputes between couples and vendors for services
                rendered are between those parties. MyBigFatIndianWedding is not
                responsible for resolving payment disputes related to vendor
                services.
              </li>
              <li>
                All prices are listed in US dollars unless otherwise stated.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">6. Content and Conduct</h2>

            <h3 className="mt-4 text-lg font-semibold">6.1 User Content</h3>
            <p>
              You retain ownership of any content you submit to the Platform
              (including reviews, photos, and profile information). By
              submitting content, you grant us a non-exclusive, worldwide,
              royalty-free license to use, display, reproduce, and distribute
              your content on the Platform and in our marketing materials.
            </p>

            <h3 className="mt-4 text-lg font-semibold">
              6.2 Prohibited Conduct
            </h3>
            <p>You agree not to:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Post false, misleading, or fraudulent content
              </li>
              <li>
                Harass, threaten, or discriminate against other users
              </li>
              <li>
                Spam vendors or couples with unsolicited messages
              </li>
              <li>
                Scrape, crawl, or use automated means to access the Platform
                without our written permission
              </li>
              <li>
                Attempt to circumvent the Platform to avoid paying subscription
                fees
              </li>
              <li>
                Upload viruses, malware, or other harmful code
              </li>
              <li>
                Impersonate another person or misrepresent your identity or
                affiliation
              </li>
              <li>
                Violate any applicable laws or regulations
              </li>
            </ul>

            <h3 className="mt-4 text-lg font-semibold">
              6.3 Content Moderation
            </h3>
            <p>
              We reserve the right to review, edit, or remove any content that
              violates these Terms or that we deem inappropriate, at our sole
              discretion. We are not obligated to monitor all content but may do
              so.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              7. Limitation of Liability
            </h2>
            <p>
              <strong>
                To the maximum extent permitted by applicable law:
              </strong>
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                MyBigFatIndianWedding is a marketplace platform. We do not
                provide wedding services and are not responsible for the
                quality, safety, legality, or delivery of any vendor&apos;s
                services.
              </li>
              <li>
                The Platform is provided &quot;as is&quot; and &quot;as
                available&quot; without warranties of any kind, either express or
                implied.
              </li>
              <li>
                We are not liable for any indirect, incidental, special,
                consequential, or punitive damages arising from your use of the
                Platform.
              </li>
              <li>
                Our total liability for any claim arising from or related to the
                Platform shall not exceed the amount you have paid to us in the
                12 months preceding the claim, or $100, whichever is greater.
              </li>
              <li>
                We do not guarantee uninterrupted or error-free operation of
                the Platform.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">8. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless
              MyBigFatIndianWedding, its officers, directors, employees, and
              agents from any claims, damages, losses, liabilities, costs, or
              expenses (including reasonable attorneys&apos; fees) arising from:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>Your use of the Platform</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any third-party rights</li>
              <li>
                Any content you submit to the Platform
              </li>
              <li>
                Any dispute between you and another user (couple or vendor)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              9. Termination
            </h2>
            <p>
              We may suspend or terminate your account and access to the
              Platform at any time, with or without cause, and with or without
              notice. Reasons for termination may include, but are not limited
              to:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>Violation of these Terms</li>
              <li>Fraudulent or illegal activity</li>
              <li>Extended period of inactivity</li>
              <li>Request by you to delete your account</li>
              <li>
                Request by law enforcement or government agencies
              </li>
            </ul>
            <p>
              Upon termination, your right to use the Platform ceases
              immediately. Provisions of these Terms that by their nature should
              survive termination will survive (including ownership, warranty
              disclaimers, indemnity, and limitations of liability).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              10. Dispute Resolution
            </h2>
            <p>
              Any disputes arising from or relating to these Terms or your use
              of the Platform shall be resolved through binding arbitration in
              accordance with the American Arbitration Association rules, except
              that either party may seek injunctive relief in any court of
              competent jurisdiction. The arbitration shall take place in the
              State of New York, and the language of the arbitration shall be
              English.
            </p>
            <p>
              You agree to resolve disputes on an individual basis and waive
              the right to participate in a class action or class-wide
              arbitration.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">11. Governing Law</h2>
            <p>
              These Terms are governed by and construed in accordance with the
              laws of the State of New York, without regard to its conflict of
              law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">12. Contact Us</h2>
            <p>
              If you have questions about these Terms of Service, please contact
              us at:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                Email:{" "}
                <a
                  href="mailto:legal@mybigfatindianwedding.com"
                  className="text-primary hover:underline"
                >
                  legal@mybigfatindianwedding.com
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
