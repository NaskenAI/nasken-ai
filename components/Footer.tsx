import Link from "next/link";
import { company } from "@/components/company";
import { navItems } from "@/components/siteData";
import { SmartLink } from "@/components/ui";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-ink-200 hover:text-white transition-colors";

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300 print:hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
          <div className="max-w-sm space-y-2">
            <Link href="/" className="text-lg font-bold text-white">
              Nasken
            </Link>
            <p className="text-sm leading-relaxed">{company.tagline}</p>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex min-h-11 items-center text-sm text-ink-200 hover:text-white"
            >
              {company.email}
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 max-w-2xl">
            {navItems.flatMap((item) => ("children" in item ? item.children : { href: item.href, label: item.label })).map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {/* The menu calls this page "Overview", which says little on its own. */}
                {item.href === "/who-we-work-with" ? "Who we work with" : item.label}
              </Link>
            ))}
            <Link href="/assessment" className={linkClass}>
              Two-week assessment
            </Link>
            <Link href="/boston" className={linkClass}>
              Healthcare AI in Boston
            </Link>
            <Link href="/new-england" className={linkClass}>
              Healthcare AI in New England
            </Link>
            <SmartLink href={company.github} className={linkClass}>
              GitHub
            </SmartLink>
            <SmartLink href={company.linkedin} className={linkClass}>
              LinkedIn
            </SmartLink>
          </nav>
        </div>

        <div className="mt-8 pt-2 border-t border-ink-800 flex flex-wrap items-center justify-between gap-x-6 text-[13px]">
          <p className="py-3">
            © {new Date().getFullYear()}{" "}
            {[company.legalName, company.base, company.serviceArea].join(" · ")}
          </p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/security" className="inline-flex min-h-11 items-center hover:text-white">
              Security
            </Link>
            <Link href="/accessibility" className="inline-flex min-h-11 items-center hover:text-white">
              Accessibility
            </Link>
            <Link href="/ai-use" className="inline-flex min-h-11 items-center hover:text-white">
              AI use
            </Link>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
