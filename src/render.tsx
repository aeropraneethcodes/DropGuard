import { renderToString } from 'react-dom/server'
import { App } from './App'
import type { Page } from './data'
export { pages } from './data'
export const render = (page: Page) => renderToString(<App page={page} />)
