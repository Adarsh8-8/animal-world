import type { AppIconName } from '../data/models'

export type { AppIconName } from '../data/models'

export function AppIcon({ name }: { name: AppIconName }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, strokeWidth: 1.9 }
  const art = {
    menu: <path {...common} d="M4 7h16M4 12h16M4 17h16" />,
    servers: <><rect {...common} x="4" y="4.5" width="16" height="5" rx="1.5" /><rect {...common} x="4" y="14.5" width="16" height="5" rx="1.5" /><path {...common} d="M7 7h.01M7 17h.01M11 7h5M11 17h5" /></>,
    home: <><path d="m3.5 11 8.5-7 8.5 7v8.5a.5.5 0 0 1-.5.5H15v-5.5H9V20H4a.5.5 0 0 1-.5-.5Z" fill="currentColor" /><path d="m3.5 11 8.5-7 8.5 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></>,
    timer: <><circle {...common} cx="12" cy="13" r="6.7" /><path {...common} d="M9.5 3.5h5M12 6.3V4M12 13l2.6-2.1M18.1 7.1l1.5-1.4" /></>,
    camera: <><path {...common} d="M4.2 8.5h3l1.3-2h7l1.3 2h3a1.3 1.3 0 0 1 1.3 1.3v8.4a1.3 1.3 0 0 1-1.3 1.3H4.2a1.3 1.3 0 0 1-1.3-1.3V9.8a1.3 1.3 0 0 1 1.3-1.3Z" /><circle {...common} cx="12" cy="14" r="3.4" /></>,
    ai: <><path d="M8.5 3.5c.8 3.1 2.3 4.6 5.5 5.5-3.2.9-4.7 2.4-5.5 5.5C7.6 11.4 6.1 9.9 3 9c3.1-.9 4.6-2.4 5.5-5.5ZM16.7 10.3c.6 2.2 1.7 3.3 3.8 3.9-2.1.6-3.2 1.7-3.8 3.8-.6-2.1-1.7-3.2-3.8-3.8 2.1-.6 3.2-1.7 3.8-3.9Z" fill="currentColor" /><path d="M17.8 3.8v3.1M16.25 5.35h3.1" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></>,
    friends: <><circle {...common} cx="9" cy="8.3" r="3" /><path {...common} d="M3.8 19.5v-1.4a5.2 5.2 0 0 1 10.4 0v1.4" /><circle {...common} cx="17.1" cy="9.2" r="2.4" /><path {...common} d="M16.1 14.5a4.5 4.5 0 0 1 4.1 4.5v.5" /></>,
  }[name]
  return <svg className={`app-icon app-icon--${name}`} viewBox="0 0 24 24" aria-hidden="true">{art}</svg>
}
