import Link from "next/link";
import { company, external } from "@/components/company";

const linkClass = "text-ink-300 hover:text-white underline-offset-4 hover:underline";

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 text-sm">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="space-y-2 text-ink-300">
            <p className="text-white font-semibold">
              {company.legalName}, Boston
            </p>
            <p>
              {company.address[0]}
              <br />
              {company.address[1]}
            </p>
            <p>
              <a href={`mailto:${company.email}`} className={linkClass}>
                {company.email}
              </a>
            </p>
          </div>

          <ul className="space-y-2">
            <li>
              <a href={company.healthSite} {...external} className={linkClass}>
                naskenhealth.com
              </a>
            </li>
            <li>
              <a href={company.linkedin} {...external} className={linkClass}>
                LinkedIn
              </a>
            </li>
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms of service
              </Link>
            </li>
          </ul>
        </div>

        <p className="mt-10 pt-6 border-t border-ink-800 text-xs text-ink-400">
          © 2026 {company.legalName}
        </p>
      </div>
    </footer>
  );
}
