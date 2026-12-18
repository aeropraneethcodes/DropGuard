import { hydrateRoot, createRoot } from 'react-dom/client'
import { App } from './App'
import { sitePath, pages, type Page } from './data'

const root = document.getElementById('root')!
const page = root.dataset.page as Page
const path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
// Some static hosts serve the homepage for unknown paths instead of 404.html.
const route = (Object.keys(pages) as Page[]).find((key) => sitePath(pages[key].path) === path) || 'missing'
if (route === 'insight' && (new URLSearchParams(location.search).has('asset') || location.hash === '#app')) {
  // Preserve QR labels on hosts that automatically remove .html extensions.
  location.replace(sitePath(pages.demo.path) + location.search + location.hash)
} else if (page === 'home' && route !== page) {
  document.title = pages[route].title
  createRoot(root).render(<App page={route} />)
} else {
  hydrateRoot(root, <App page={page} />)
}
