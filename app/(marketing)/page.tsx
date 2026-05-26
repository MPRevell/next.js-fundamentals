import Link from 'next/link'
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  LayoutDashboardIcon,
} from 'lucide-react'

import Button from '../components/ui/Button'

const courseHighlights = [
  'App Router pages and layouts',
  'Server actions for forms',
  'Protected dashboard workflows',
]

const localStats = [
  { label: 'Route groups', value: 'Marketing + Auth' },
  { label: 'Data layer', value: 'Drizzle ORM' },
  { label: 'Test runner', value: 'Vitest' },
]

export default async function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-base">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <div className="inline-flex items-center rounded-full border border-purple-200 bg-white px-3 py-1 text-sm font-medium text-purple-700 shadow-sm dark:border-purple-900 dark:bg-dark-elevated dark:text-purple-300">
            Next.js Fundamentals course project
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white sm:text-5xl md:text-6xl">
            Keep every issue moving from idea to done.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            Mode is a compact issue tracker built while learning the core
            patterns of modern Next.js apps, including routes, server actions,
            auth, data fetching, and deployment.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup">
              <Button
                size="lg"
                className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Get started
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="inline-flex w-full items-center justify-center gap-2 bg-white sm:w-auto dark:bg-dark-elevated"
              >
                <LayoutDashboardIcon className="h-4 w-4" aria-hidden="true" />
                View dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-mode dark:border-dark-border-default dark:bg-dark-elevated">
          <div className="rounded-md border border-gray-100 bg-gray-50 p-4 dark:border-dark-border-subtle dark:bg-dark-high">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 dark:border-dark-border-subtle">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Sprint board
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Local development preview
                </p>
              </div>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-900 dark:text-green-300">
                Live
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {['Design issue cards', 'Protect dashboard routes', 'Ship API routes'].map(
                (item, index) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-3 dark:border-dark-border-subtle dark:bg-dark-base"
                  >
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      {item}
                    </span>
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                      #{index + 1}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white dark:border-dark-border-subtle dark:bg-dark-base">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-3">
          {courseHighlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-dark-border-default dark:bg-dark-elevated"
            >
              <CheckCircle2Icon
                className="mt-0.5 h-5 w-5 flex-none text-green-600 dark:text-green-400"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-base font-semibold text-gray-950 dark:text-white">
                  {highlight}
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Kept visible on the home screen so the course milestones stay
                  easy to scan while running on localhost.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-dark-high">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="grid gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-dark-border-default dark:bg-dark-elevated md:grid-cols-3">
            {localStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md bg-gray-50 px-4 py-3 dark:bg-dark-base"
              >
                <p className="text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-gray-950 dark:text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
