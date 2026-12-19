import type { Page } from '@playwright/test'

export const getAppTabs = (page: Page) =>
  page.getByRole('tablist', { name: 'Application tab navigation' })

export const getSnackbar = (page: Page) =>
  page
    .getByRole('alert')
    .filter({ has: page.getByRole('button', { name: 'Close' }) })

export const getSearchField = (page: Page) =>
  page
    .getByRole('search', { name: 'Filter' })
    .getByRole('textbox', { name: 'Search' })
