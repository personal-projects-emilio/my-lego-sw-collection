import {
  type FC,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  useRef,
  useState,
} from 'react'
import { MdChevronRight } from 'react-icons/md'

import { Menu as MuiMenu, MenuItem } from '@mui/material'

import useMenuStyles from './Menu.styles'
import type { SubmenuItem } from './menu.types'
import { type InjectedMenuItemProps, MenuItemContent } from './MenuItems'
import { renderMenuItems } from './renderMenuItems'

type NestedMenuItemProps = InjectedMenuItemProps & {
  item: SubmenuItem
  onClose: () => void
}

const isInside = ({
  element,
  target,
}: {
  element: HTMLElement | null
  target: EventTarget | null
}) => target instanceof Node && !!element?.contains(target)

const NestedMenuItem: FC<NestedMenuItemProps> = ({
  item,
  onClose,
  ...menuItemProps
}) => {
  const { classes } = useMenuStyles()
  const [itemElement, setItemElement] = useState<HTMLLIElement | null>(null)
  const paperRef = useRef<HTMLDivElement>(null)
  const [openedBy, setOpenedBy] = useState<'pointer' | 'keyboard'>()
  const isOpen = !!openedBy && !item.disabled && !!itemElement
  const byKeyboard = openedBy === 'keyboard'

  const closeSubmenu = () => {
    setOpenedBy(undefined)
    itemElement?.focus()
  }

  const onBlur = ({ relatedTarget }: FocusEvent) => {
    const parentList = itemElement?.parentElement ?? null
    if (
      isInside({ element: parentList, target: relatedTarget }) &&
      !isInside({ element: itemElement, target: relatedTarget })
    )
      setOpenedBy(undefined)
  }

  return (
    <>
      <MenuItem
        {...menuItemProps}
        ref={setItemElement}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        disabled={item.disabled}
        onBlur={onBlur}
        onClick={(event) =>
          setOpenedBy(event.detail === 0 ? 'keyboard' : 'pointer')
        }
        onKeyDown={(event) => {
          if (isOpen && ['ArrowLeft', 'Escape'].includes(event.key)) {
            event.preventDefault()
            event.stopPropagation()
            closeSubmenu()
            return
          }
          if (event.key !== 'ArrowRight') return
          event.preventDefault()
          event.stopPropagation()
          setOpenedBy('keyboard')
        }}
        onMouseEnter={(event) => {
          event.currentTarget.focus()
          setOpenedBy('pointer')
        }}
        onMouseLeave={(event) => {
          if (
            !isInside({
              element: paperRef.current,
              target: event.relatedTarget,
            })
          )
            setOpenedBy(undefined)
        }}
      >
        <MenuItemContent
          trailing={
            <>
              {item.shortcut}
              <MdChevronRight aria-hidden />
            </>
          }
          icon={item.icon}
          label={item.label}
        />
      </MenuItem>
      <MuiMenu
        anchorEl={itemElement}
        anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
        autoFocus={byKeyboard}
        className={classes.submenu}
        disableAutoFocus={!byKeyboard}
        disableEnforceFocus
        disableRestoreFocus
        hideBackdrop
        onClose={closeSubmenu}
        open={isOpen}
        slotProps={{
          list: {
            'aria-label': item.label,
            onKeyDown: (event: KeyboardEvent<HTMLUListElement>) => {
              // Other keys would also reach the parent menu, which moves its own focus
              if (!['Escape', 'Tab'].includes(event.key))
                event.stopPropagation()
              if (event.key !== 'ArrowLeft') return
              event.preventDefault()
              closeSubmenu()
            },
          },
          paper: {
            ref: paperRef,
            className: classes.submenuPaper,
            onBlur,
            onMouseLeave: (event: MouseEvent<HTMLDivElement>) => {
              if (
                !isInside({ element: itemElement, target: event.relatedTarget })
              )
                setOpenedBy(undefined)
            },
          },
        }}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
      >
        {renderMenuItems({ items: item.items, onClose })}
      </MuiMenu>
    </>
  )
}

export default NestedMenuItem
