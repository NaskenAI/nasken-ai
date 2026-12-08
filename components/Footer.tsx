import Link from "next/link";
import { company, external } from "@/components/company";

const linkClass = "text-ink-muted underline-offset-4 hover:text-accent hover:underline";

// One plain row that wraps onto stacked lines on narrow screens.
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-content py-8 text-[0.9375rem]">
        <p className="text-xl font-semibold tracking-tight text-ink">Nasken</p>
        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-ink-muted">
          <span>{company.legalName}, Boston</span>
          <span>
            {company.address[0]}, {company.address[1]}
          </span>
          <a href={`mailto:${company.email}`} className={linkClass}>
            {company.email}
          </a>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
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
        <p className="mt-6 text-sm text-ink-muted">© 2026 {company.legalName}</p>
      </div>
    </footer>
  );
}
