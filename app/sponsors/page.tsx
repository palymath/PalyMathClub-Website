import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { PageIntro, PageShell } from '@/components/site-header'

const EMAIL = 'palymathclub@gmail.com'

export const metadata = {
  title: 'Sponsors',
  description: 'Thank you to the sponsors who support Paly Math Club.',
}

const PLATINUM_SPONSORS = [
  {
    name: 'Citadel',
    logo: '/images/citadel-logo.png',
    alt: 'Citadel logo',
    href: 'https://www.citadel.com',
  },
  {
    name: 'Optiver',
    logo: '/images/optiver-logo.png',
    alt: 'Optiver logo',
    href: 'https://www.optiver.com',
  },
]

export default function SponsorsPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Our supporters"
        title="Sponsors"
        description="Thank you for supporting us!"
      />
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 pb-24 lg:px-8">
        <article className="w-full rounded-2xl border border-[#cbd8c8] bg-white p-8 sm:p-12">
          <h2 className="text-center text-3xl font-black tracking-tight">
            Platinum Team Sponsors
          </h2>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            {PLATINUM_SPONSORS.map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${sponsor.name}`}
                className="flex h-60 w-full items-center justify-center rounded-2xl border border-[#cbd8c8] bg-white p-10 transition-colors hover:border-[#1b5e3c] sm:h-72"
              >
                <img
                  src={sponsor.logo}
                  alt={sponsor.alt}
                  className="h-full w-full object-contain"
                />
              </a>
            ))}
          </div>
        </article>

        <article className="w-full rounded-2xl border border-[#cbd8c8] bg-white p-8 text-center sm:p-12">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Interested in collaborating with us?
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b5e3c] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#154a2f]"
            >
              Find out more
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="https://paypal.com/paypalme/palymathclub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1b5e3c] bg-white px-5 py-3 text-sm font-bold text-[#1b5e3c] transition-colors hover:bg-[#dcebd7]"
            >
              Donate via PayPal
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="https://docs.google.com/document/d/1sHNiuYAT6bZW0HEfU57I9IBTZ0LwaSeXCG44nvKf9hg/preview"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1b5e3c] px-5 py-3 text-sm font-bold text-[#1b5e3c] transition-colors hover:bg-[#dcebd7]"
            >
              View prospectus
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${EMAIL}?subject=Sponsorship`}
              className="inline-flex items-center gap-2 rounded-full border border-[#1b5e3c] px-5 py-3 text-sm font-bold text-[#1b5e3c] transition-colors hover:bg-[#dcebd7]"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email us
            </a>
          </div>
        </article>
      </section>
    </PageShell>
  )
}
