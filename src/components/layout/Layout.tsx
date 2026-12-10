import type { FC } from 'react'

import { Outlet } from '@tanstack/react-router'
import AuthProvider from 'providers/AuthProvider'

import { TagsDrawerProvider } from '../overlays/TagsDrawer'
import Header from './Header'

const Layout: FC = () => {
  return (
    <AuthProvider>
      <TagsDrawerProvider>
        <Header />
        <Outlet />
      </TagsDrawerProvider>
    </AuthProvider>
  )
}

export default Layout
