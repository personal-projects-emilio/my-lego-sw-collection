import type { FC } from 'react'

import { Tab, Tabs } from '@mui/material'
import { createLink, Link } from '@tanstack/react-router'
import { useCurrentRoute } from 'hooks'
import { useAuth } from 'providers/AuthProvider'
import { pickFilterSearch } from 'utils/itemsFilter'

const TabLink = createLink(Tab)

const TabsNavigation: FC = () => {
  const { isOwner, logout, userId } = useAuth()
  const currentRoute = useCurrentRoute()

  return (
    <Tabs
      value={
        isOwner ||
        !['/loose-minifigs', '/resale-sets'].includes(String(currentRoute.id))
          ? currentRoute.id
          : false
      }
      allowScrollButtonsMobile
      aria-label="Application tab navigation"
      component="nav"
      scrollButtons="auto"
      variant="scrollable"
    >
      <TabLink
        label="Minifigs"
        search={pickFilterSearch}
        to="/minifigs"
        value="/minifigs"
      />
      <TabLink
        label="Sets"
        search={pickFilterSearch}
        to="/sets"
        value="/sets"
      />
      <TabLink
        label="Timeline"
        search={pickFilterSearch}
        to="/timeline"
        value="/timeline"
      />
      {isOwner && (
        <TabLink
          label="Loose minifigs"
          search={pickFilterSearch}
          to="/loose-minifigs"
          value="/loose-minifigs"
        />
      )}
      {isOwner && (
        <TabLink
          label="Resale sets"
          search={pickFilterSearch}
          to="/resale-sets"
          value="/resale-sets"
        />
      )}
      {userId ? (
        <Tab label="Logout" onClick={logout} />
      ) : (
        <Tab component={Link} label="Login" to="/auth" value="/auth" />
      )}
    </Tabs>
  )
}

export default TabsNavigation
