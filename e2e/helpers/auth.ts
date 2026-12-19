import type { Page, Request } from '@playwright/test'

export const ownerOnlyTabs = ['Loose minifigs', 'Resale sets']

export const appPaths = [
  '/minifigs',
  '/sets',
  '/timeline',
  '/loose-minifigs',
  '/resale-sets',
]

export const collectPrivateReads = (page: Page) => {
  const privateReads: string[] = []
  page.on('request', (request: Request) => {
    const { pathname } = new URL(request.url())
    if (['/resaleSets.json', '/bricksetIgnoreList.json'].includes(pathname))
      privateReads.push(pathname)
  })
  return privateReads
}
