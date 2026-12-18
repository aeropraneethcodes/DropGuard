import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { sitePath, navigation, pages, type Page } from './data'

const paths = {
  menu: 'M2 8h20M2 16h20',
  close: 'm5 5 14 14M19 5 5 19',
  expand: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  layers: 'm2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  cube: 'm12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12m-9-5 9 5 9-5',
  zoom: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5M7.5 10.5h6m-3-3v6',
  plus: 'M4 12h16M12 4v16',
  scan: 'M3 8V3h5M16 3h5v5M3 16v5h5m8 0h5v-5M4 12h16',
  print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM18 11h-1',
  check: 'm4 13 5 5L20 6',
}
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}

export function Brand({ reverse = false }: { reverse?: boolean }) {
  return (
    <a className="brand" href={sitePath('/')} aria-label="DropGuard home">
      <img
        width="480"
        height="100"
        alt="DropGuard"
        src={sitePath('/brand/dropguard-wordmark-') + (reverse ? 'reverse' : 'primary') + '.svg'}
      />
    </a>
  )
}
export function Header({ page }: { page: Page }) {
  const [open, change] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const active = page === 'paper' ? 'research' : page === 'demo' ? 'insight' : page
  useEffect(() => {
    const query = window.matchMedia('(min-width: 761px)')
    const close = () => change(false)
    const escape = (e: KeyboardEvent) => {
      if (open && e.key === 'Escape') {
        close()
        menu.current?.focus()
      }
    }
    window.addEventListener('keydown', escape)
    query.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', escape)
      query.removeEventListener('change', close)
    }
  }, [open])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        className="site-top"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) change(false)
        }}
      >
        <div className="wrap nav-wrap">
          <Brand />
          <button
            ref={menu}
            aria-controls="nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="menu"
            onClick={() => change(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main navigation">
            {navigation.map((key) => (
              <a
                key={key}
                href={sitePath(pages[key].path)}
                onClick={() => change(false)}
                aria-current={key === active ? 'page' : undefined}
              >
                {pages[key].label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Brand reverse />
            <p>
              Student-led aerospace engineering
              <br />
              Conrad Challenge 2026–2027 · Aerospace &amp; Aviation
            </p>
          </div>
          <nav aria-label="Footer">
            {navigation.map((key) => (
              <a key={key} href={sitePath(pages[key].path)}>
                {pages[key].label}
              </a>
            ))}
          </nav>
        </div>
        <div className="foot-end">
          <span>© 2026 DropGuard</span>
          <span>Research prototype. No certification or commercial release.</span>
          <a href={sitePath('/lab/')}>Compression lab</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export function Kicker({ children }: { children: ReactNode }) {
  return <div className="kicker">{children}</div>
}
export function Picture({
  name,
  alt,
  priority = false,
  className = '',
  sizes = '(max-width: 760px) 95vw, 48vw',
}: {
  name: string
  alt: string
  priority?: boolean
  className?: string
  sizes?: string
}) {
  const [broken, setBroken] = useState(false)
  const single = name.startsWith('insight-') || name === 'underside'
  const src = sitePath('/images/') + name + (name.startsWith('insight-') ? '.jpg' : '.webp')
  if (broken)
    return (
      <span className="unavailable" role="img" aria-label={alt}>
        Image unavailable. {alt}
      </span>
    )
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      draggable={false}
      srcSet={
        single
          ? undefined
          : sitePath('/images/') +
            name +
            '-small.webp 620w, ' +
            src +
            ' ' +
            (name === 'assembly'
              ? 1600
              : name === 'separated'
                ? 1500
                : name === 'fury'
                  ? 1128
                  : name === 'measuring'
                    ? 1540
                    : name === 'profile'
                      ? 1250
                      : 1100) +
            'w'
      }
      sizes={single ? undefined : sizes}
      onError={() => setBroken(true)}
      loading="eager"
      fetchPriority={priority ? 'high' : 'low'}
      decoding="async"
    />
  )
}
export function Modal({
  children,
  title,
  onClose,
  className = '',
}: {
  children: ReactNode
  title: string
  onClose: () => void
  className?: string
}) {
  const el = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = el.current!
    dialog.showModal()
    return () => {
      dialog.close()
    }
  }, [])
  return (
    <dialog
      aria-labelledby={id}
      ref={el}
      className={className}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === el.current) onClose()
      }}
    >
      <div className="modal-inner">
        <div className="modal-title">
          <h2 id={id}>{title}</h2>
          <button aria-label="Close" className="icon-btn" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Disclosure({
  title,
  children,
  initial = false,
}: {
  title: string
  children: ReactNode
  initial?: boolean
}) {
  return (
    <details open={initial || undefined}>
      <summary>
        {title}
        <Icon name="plus" size={18} />
      </summary>
      <div>{children}</div>
    </details>
  )
}
export function PrintButton() {
  return (
    <button className="btn outline" onClick={() => window.print()}>
      <Icon name="print" size={18} />
      Print or save PDF
    </button>
  )
}
export function SectionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={href}>
      {children}
    </a>
  )
}
export function Title({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="wrap page-intro">
      <div>
        <Kicker>{label}</Kicker>
        <h1>{title}</h1>
      </div>
      <div className="intro-copy">{children}</div>
    </section>
  )
}
