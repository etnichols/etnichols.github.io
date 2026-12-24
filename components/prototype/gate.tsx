'use client'

// PROTOTYPE: see README.md in this folder.
import { ReactNode, Suspense } from 'react'
import { View, useVariant } from './shared'

import { PrototypeSwitcher } from './switcher'
import { VariantA } from './variant-a'
import { VariantB } from './variant-b'
import { VariantC } from './variant-c'

const enabled = process.env.PROTOTYPE === 'on'
const variants = { A: VariantA, B: VariantB, C: VariantC }

function PageGate({ view, children }: { view: View; children: ReactNode }) {
  const { key } = useVariant()
  if (key === 'current') return <>{children}</>
  const Variant = variants[key]
  return <Variant {...view} />
}

/** Shows the chosen variant of a page, or today's page (children). */
export function PrototypePage(props: { view: View; children: ReactNode }) {
  if (!enabled) return <>{props.children}</>
  return (
    <Suspense>
      <PageGate {...props} />
    </Suspense>
  )
}

function ChromeGate({ current, children }: { current: ReactNode; children: ReactNode }) {
  const { key } = useVariant()
  if (key === 'current') return <>{current}</>
  return <div className="proto min-h-screen font-google">{children}</div>
}

/** Swaps out the shared header, footer and container, which each variant replaces. */
export function PrototypeChrome(props: { current: ReactNode; children: ReactNode }) {
  if (!enabled) return <>{props.current}</>
  return (
    <Suspense>
      <ChromeGate {...props} />
      <PrototypeSwitcher />
    </Suspense>
  )
}
