import { CalendarDays } from "lucide-react";
import { company } from "@/components/company";

// "Book a 30-minute call" card, used on /contact and the home-page contact
// section. A plain outbound link to Calendly: no embedded widget or script,
// because the privacy policy says the site loads nothing from other
// companies' servers.
export default function BookingCard() {
  return (
    <div className="max-w-2xl mx-auto mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-teal-50/60 border border-teal-100 rounded-2xl p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white border border-teal-100 flex items-center justify-center shrink-0">
          <CalendarDays size={18} className="text-teal-600" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">
            Book a 30-minute call
          </p>
          <p className="text-sm text-ink-500">
            Prefer to talk? Pick a time that suits you.
          </p>
        </div>
      </div>
      <a
        href={company.booking}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 bg-ink text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-ink-800 transition-colors shrink-0"
      >
        Book a 30-minute call
      </a>
    </div>
  );
}
