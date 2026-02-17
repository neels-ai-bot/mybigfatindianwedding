import Link from "next/link";
import { Heart } from "lucide-react";

const footerSections = [
  {
    title: "For Couples",
    links: [
      { label: "Find Vendors", href: "/vendors" },
      { label: "Budget Calculator", href: "/budget-calculator" },
      { label: "How It Works", href: "/how-it-works" },
    ],
  },
  {
    title: "For Vendors",
    links: [
      { label: "List Your Business", href: "/vendor-signup" },
      { label: "Pricing", href: "/pricing" },
      { label: "Vendor Login", href: "/auth/login?type=vendor" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Footer Columns */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center gap-2 border-t pt-8 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <Heart className="size-4 text-rose-500 fill-rose-500" />
            <span className="text-sm font-semibold">
              MyBigFat<span className="text-rose-500">Indian</span>Wedding
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} MyBigFatIndianWedding. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
