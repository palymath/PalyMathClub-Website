import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageIntro, PageShell } from '@/components/site-header'

export const metadata = {
  title: 'Sponsors',
  description: 'Thank you to the sponsors who support Paly Math Club.',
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
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-24 lg:px-8">
        <article className="w-full rounded-2xl border border-[#cbd8c8] bg-white p-8 sm:p-12">
          <h2 className="text-center text-3xl font-black tracking-tight">
            Platinum Team Sponsors
          </h2>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            {PLATINUM_SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="flex h-60 w-full items-center justify-center rounded-2xl border border-[#cbd8c8] bg-white p-10 sm:h-72"
              >
                <img
                  src={sponsor.logo}
                  alt={sponsor.alt}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </article>

        <article className="w-full rounded-2xl border border-[#cbd8c8] bg-white p-8 text-center sm:p-12">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Interested in collaborating with us?
          </h2>
          <div className="mt-8 flex justify-center">
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b5e3c] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#154a2f]"
            >
              Find out more
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </PageShell>
  )
}
