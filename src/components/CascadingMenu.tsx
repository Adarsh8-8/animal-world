import { useEffect, useMemo, useRef, useState } from 'react'
import { menuSections, type MenuNode } from '../data/menuData'
import { interactionTiming } from './ui/interaction'
import { Button } from './ui/Button'

interface CascadingMenuProps {
  onClose: () => void
  onProfile: () => void
  onSettings: () => void
}

interface MenuPanel {
  title: string
  items: MenuNode[]
}

const exitDuration = interactionTiming.normal

export function CascadingMenu({ onClose, onProfile, onSettings }: CascadingMenuProps) {
  const [path, setPath] = useState<MenuNode[]>([])
  const [isLeaving, setIsLeaving] = useState(false)
  const exitTimer = useRef<number | undefined>(undefined)

  const panels = useMemo<MenuPanel[]>(
    () => [{ title: 'Menu', items: menuSections }, ...path.map((node) => ({ title: node.label, items: node.children ?? [] }))],
    [path],
  )

  useEffect(() => () => window.clearTimeout(exitTimer.current), [])

  const selectItem = (item: MenuNode, panelIndex: number) => {
    if (item.id === 'profile') {
      onProfile()
      return
    }
    if (item.id === 'settings') {
      onSettings()
      return
    }
    if (!item.children?.length || isLeaving) return
    setPath((currentPath) => [...currentPath.slice(0, panelIndex), item])
  }

  const goBack = () => {
    if (isLeaving) return
    if (path.length === 0) {
      onClose()
      return
    }

    setIsLeaving(true)
    exitTimer.current = window.setTimeout(() => {
      setPath((currentPath) => currentPath.slice(0, -1))
      setIsLeaving(false)
    }, exitDuration)
  }

  return (
    <aside className="menu-cascade" aria-label="Menu navigation">
      {panels.map((panel, panelIndex) => {
        const isLastPanel = panelIndex === panels.length - 1
        return (
          <section className={`menu-panel${isLeaving && isLastPanel ? ' menu-panel--leaving' : ''}`} key={`${panel.title}-${panelIndex}`}>
            <header className="menu-panel__header">
              <h2>{panel.title}</h2>
              <Button className="menu-panel__back" onClick={goBack}>
                {panelIndex === 0 ? 'Close' : 'Back'}
              </Button>
            </header>
            <div className="menu-panel__items">
              {panel.items.map((item) => (
                <Button className="menu-panel__item" key={item.id} onClick={() => selectItem(item, panelIndex)}>
                  <span>{item.label}</span>
                  {item.children?.length ? <span aria-hidden="true">›</span> : null}
                </Button>
              ))}
            </div>
          </section>
        )
      })}
    </aside>
  )
}
