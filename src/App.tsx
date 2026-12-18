import { sitePath } from './data'
import { Component, useEffect, type ReactNode } from 'react'
import type { Page } from './data'
import { Header, Footer, Kicker } from './ui'
import { Home } from './pages/Home'
import { Research, Prospectus } from './pages/Research'
import { Technology } from './pages/Technology'
import { About } from './pages/About'
import { Insight } from './pages/Insight'
import { Demo } from './pages/Demo'

function Missing() {
  return (
    <section className="wrap band missing">
      <Kicker>404 · Page not found</Kicker>
      <h1>We couldn’t find that page.</h1>
      <p>The address may have changed. Explore the current design or return to the homepage.</p>
      <div className="actions">
        <a href={sitePath('/')} className="btn primary">
          Return home
        </a>
        <a href={sitePath('/technology/')} className="btn outline">
          Explore the technology
        </a>
      </div>
    </section>
  )
}

const views = {
  home: Home,
  technology: Technology,
  research: Research,
  paper: Prospectus,
  insight: Insight,
  demo: Demo,
  about: About,
  missing: Missing,
}
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed)
      return (
        <section className="wrap band">
          <h1>We couldn’t display this page.</h1>
          <button className="btn primary" onClick={() => location.reload()}>
            Reload page
          </button>
        </section>
      )
    return this.props.children
  }
}
export function App({ page }: { page: Page }) {
  const Content = views[page]
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.06 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      <Header page={page} />
      <main id="main" tabIndex={-1} className={'page-' + page}>
        <Boundary>
          <Content />
        </Boundary>
      </main>
      <Footer />
    </>
  )
}
