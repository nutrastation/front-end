import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/store/Breadcrumbs';
import { MessageCircle, Mail, Clock, MapPin, Phone } from 'lucide-react';
import { STORE_CONTACT, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact NutraStation customer care for order tracking, skincare consultations, and wholesale inquiries.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  return (
    <div className="ns-container py-6">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="max-w-[800px] mx-auto py-10 flex flex-col gap-10">
        <div className="text-center">
          <h1 className="text-[clamp(32px,3.5vw,48px)] font-black text-[var(--ns-ink)]">
            We are here to help
          </h1>
          <p className="text-[18px] text-[var(--ns-muted)] mt-2">
            Reach out for order updates, routine consultations, or product recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WhatsApp Card */}
          <div className="ns-card p-8 flex flex-col justify-between gap-6 shadow-xs">
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-whatsapp)] flex items-center justify-center">
                <MessageCircle className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h2 className="text-[20px] font-black text-[var(--ns-ink)]">
                WhatsApp Support
              </h2>
              <p className="text-[14.5px] text-[var(--ns-muted-2)]">
                Our fastest channel for order confirmation, delivery status and custom advice.
              </p>
              <a
                href={STORE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                <span>{STORE_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                'Hi NutraStation! I have a question regarding my order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !min-h-[48px] text-[15px] flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Email & Hours Card */}
          <div className="ns-card p-8 flex flex-col justify-between gap-6 shadow-xs">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] flex items-center justify-center">
                <Mail className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h2 className="text-[20px] font-black text-[var(--ns-ink)]">
                Contact & Location
              </h2>
              <div className="flex flex-col gap-2.5 text-[14.5px] text-[var(--ns-muted-2)]">
                <a
                  href={STORE_CONTACT.phoneHref}
                  className="flex items-center gap-2 hover:text-[var(--ns-ink)] transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                  <span>{STORE_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={STORE_CONTACT.emailHref}
                  className="flex items-center gap-2 hover:text-[var(--ns-ink)] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                  <span>{STORE_CONTACT.email}</span>
                </a>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
                  <span>10:00 am to 8:00 pm, Mon to Sat</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[var(--ns-green)] shrink-0 mt-0.5" />
                  <span>{STORE_CONTACT.address}</span>
                </div>
              </div>
            </div>

            <p className="text-[13px] text-[var(--ns-muted)]">
              Cash on Delivery orders dispatched within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
