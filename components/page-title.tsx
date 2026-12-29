import { ReactNode } from 'react'

export default function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-balance pt-8 text-[2rem] leading-[1.2] tracking-[-0.015em]">{children}</h1>
  )
}
