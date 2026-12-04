'use client'

import Link from 'next/link'
import { useState } from 'react'

export type NavDropdownItem = {
  href: string
  label: string
  emphasis?: boolean
}

type NavDropdownProps = {
  href: string
  label: string
  items: NavDropdownItem[]
  menuLabel: string
}

export function NavDropdown({ href, label, items, menuLabel }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocusCapture={() => setIsOpen(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsOpen(false)
        }
      }}
    >
      <Link href={href} className="corporate-nav-link !text-base" aria-haspopup="true" aria-expanded={isOpen}>
        {label}
      </Link>
      <div
        role="group"
        aria-label={menuLabel}
        className={`absolute left-0 top-full z-50 flex max-h-[min(70vh,34rem)] w-72 flex-col overflow-y-auto rounded-md border border-slate-200 bg-white p-2 shadow-xl transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
          isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded px-3 py-2.5 text-sm leading-snug text-slate-800 hover:bg-lime-50 hover:text-lime-800 focus-visible:bg-lime-50 focus-visible:outline-none ${item.emphasis ? 'font-semibold' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
