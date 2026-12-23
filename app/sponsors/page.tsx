import Link from 'next/link'
import { ArrowRight, Award } from 'lucide-react'
import { PageIntro, PageShell } from '@/components/site-header'

export const metadata = {
  title: 'Sponsors',
  description: 'Thank you to the sponsors who support the Paly Math Club.',
}

const PLATINUM_SPONSORS = [
  {
    name: 'Citadel',
    logo: '/images/citadel-logo.png',
    alt: 'Citadel logo',
  },
  {
    name: 'Optiver',
    logo: '/images/optiver-logo.png',
    alt: 'Optiver logo',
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
      <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 pb-24 lg:px-8">
        <article className="rounded-2xl border border-[#cbd8c8] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#dcebd7] text-[#1b5e3c]">
              <Award aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-black tracking-tight">Platinum Team Sponsor</h2>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
            {PLATINUM_SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="flex h-36 items-center justify-center rounded-2xl border border-[#cbd8c8] bg-white p-6"
              >
                <img
                  src={sponsor.logo}
                  alt={sponsor.alt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-lg font-semibold text-[#4a5a4e]">
            Thank you for supporting us!
          </p>

          <div className="mt-6 flex justify-center">
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b5e3c] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#154a2f]"
            >
              Collaborate with us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </PageShell>
  )
}
