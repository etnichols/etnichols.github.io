'use client'

// PROTOTYPE: see README.md in this folder.
import { VARIANTS, useVariant } from './shared'
import { useCallback, useEffect } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const STORAGE_KEY = 'prototype-variant'

export function PrototypeSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const param = useSearchParams().get('variant')
  const current = useVariant()

  const go = useCallback(
    (step: number) => {
      const index = VARIANTS.findIndex((v) => v.key === current.key)
      const next = VARIANTS[(index + step + VARIANTS.length) % VARIANTS.length]
      router.replace(`${pathname}?variant=${next.key}`)
    },
    [current.key, pathname, router]
  )

  // Links inside posts and search results don't carry the variant, so put it back.
  useEffect(() => {
    if (param) sessionStorage.setItem(STORAGE_KEY, param)
    else {
      const last = sessionStorage.getItem(STORAGE_KEY)
      if (last) router.replace(`${pathname}?variant=${last}${window.location.hash}`)
    }
  }, [param, pathname, router])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, [contenteditable]')) return
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const button = 'flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/20'
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center rounded-full bg-black p-1 font-google text-sm text-white shadow-lg ring-1 ring-white/30">
      <button className={button} onClick={() => go(-1)} aria-label="Previous design">
        ←
      </button>
      <span className="w-36 text-center" aria-live="polite">
        {current.key === 'current' ? current.name : `${current.key}: ${current.name}`}
      </span>
      <button className={button} onClick={() => go(1)} aria-label="Next design">
        →
      </button>
    </div>
  )
}
