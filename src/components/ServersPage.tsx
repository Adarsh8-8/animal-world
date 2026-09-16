import { useEffect, useRef, useState, type CSSProperties } from 'react'
import battleArenaArtwork from '../assets/server-battle-arena.png'
import eventsHubArtwork from '../assets/server-events-hub.png'
import globalTalkArtwork from '../assets/server-global-talk.png'
import tradingPostArtwork from '../assets/server-trading-post.png'
import wildExpeditionsArtwork from '../assets/server-wild-expeditions.png'
import { desktopServerWorlds, leaderboardEntries, servers, type DesktopServerWorld, type Server, type ServerChannel } from '../data/serverData'
import { interactionTiming } from './ui/interaction'
import { Modal } from './ui/Modal'
import { Button, ChannelItem, Tooltip } from './ui'
import { useAuth } from '../auth'

interface ServersPageProps {
  onHome: () => void
  onNavigate: (path: string) => void
  serverId?: string
  channelId?: string
  onServerSelect: (id: string) => void
  onChannelSelect: (serverId: string, channelId: string) => void
  onServerBack: () => void
  onChannelBack: (serverId: string) => void
}

const exitDuration = interactionTiming.normal

const artworkByWorldId: Record<string, string> = {
  'battle-arena': battleArenaArtwork,
  'wild-expeditions': wildExpeditionsArtwork,
  'trading-post': tradingPostArtwork,
  'events-hub': eventsHubArtwork,
  'global-talk': globalTalkArtwork,
}

const thumbnailPositionByWorldId: Record<string, string> = {
  'battle-arena': '72% 45%',
  'wild-expeditions': '66% 38%',
  'trading-post': '52% 56%',
  'events-hub': '72% 42%',
  'global-talk': '50% 48%',
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => unknown
}

export function ServersPage({ onHome, onNavigate, serverId, channelId, onServerSelect, onChannelSelect, onServerBack, onChannelBack }: ServersPageProps) {
  const [selectedServer, setSelectedServer] = useState<Server | null>(null)
  const [selectedChannel, setSelectedChannel] = useState<ServerChannel | null>(null)
  const [rulesServer, setRulesServer] = useState<Server | null>(null)
  const [agreedServerIds, setAgreedServerIds] = useState<string[]>([])
  const [hasAgreed, setHasAgreed] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)
  const [showPinnedInfo, setShowPinnedInfo] = useState(false)
  const exitTimer = useRef<number | undefined>(undefined)
  const longPressHandled = useRef(false)

  useEffect(() => () => {
    window.clearTimeout(exitTimer.current)
  }, [])

  useEffect(() => {
    const server = servers.find((item) => item.id === serverId) ?? null
    setSelectedServer(server)
    setSelectedChannel(server?.channels.find((channel) => channel.id === channelId) ?? null)
  }, [serverId, channelId])

  const selectServer = (server: Server) => {
    if (longPressHandled.current) {
      longPressHandled.current = false
      return
    }
    setHasAgreed(false)
    if (agreedServerIds.includes(server.id)) {
      setSelectedServer(server)
      setSelectedChannel(null)
      setShowPinnedInfo(false)
      onServerSelect(server.id)
      return
    }
    setRulesServer(server)
  }

  const enterServer = () => {
    if (!rulesServer || !hasAgreed) return
    setAgreedServerIds((ids) => [...new Set([...ids, rulesServer.id])])
    setSelectedServer(rulesServer)
    setSelectedChannel(null)
    setShowPinnedInfo(false)
    onServerSelect(rulesServer.id)
    setRulesServer(null)
  }

  const backFromChannel = () => {
    if (isLeaving) return
    setIsLeaving(true)
    exitTimer.current = window.setTimeout(() => {
      setSelectedChannel(null)
      setIsLeaving(false)
      if (selectedServer) onChannelBack(selectedServer.id)
    }, exitDuration)
  }

  const backFromServer = () => {
    if (isLeaving) return
    setIsLeaving(true)
    exitTimer.current = window.setTimeout(() => {
      setSelectedServer(null)
      setIsLeaving(false)
      onServerBack()
    }, exitDuration)
  }

  return (
    <main className="servers-page">
      {!serverId ? <DesktopServerBrowser onHome={onHome} onNavigate={onNavigate} onOpenServer={onServerSelect} /> : null}
      <header className="servers-page__header">
        <Button className="servers-page__home" onClick={onHome}>‹ Home</Button>
        <h1>Servers</h1>
      </header>

      <div className={`server-cascade${selectedChannel ? ' server-cascade--channel-open' : ''}`} aria-label="Servers navigation">
        <section className="server-panel server-selector" aria-label="Server list">
          <div className="server-icons">
            {servers.filter((server) => server.id !== 'global-5').map((server) => <Tooltip className="server-tooltip-host" content={server.name} delay={0} key={server.id} longPressDelay={interactionTiming.longPress} onLongPress={() => { longPressHandled.current = true }} placement="right" releaseDuration={interactionTiming.tooltipRelease}>
              <button aria-label={server.name} aria-pressed={selectedServer?.id === server.id} className="server-icon-button" type="button" onClick={() => selectServer(server)}><span className={`server-icon ${server.iconClass}`} aria-hidden="true">{server.icon}</span></button>
            </Tooltip>)}
          </div>
        </section>

        {selectedServer ? (
          <section className={`server-panel server-info-panel${isLeaving && !selectedChannel ? ' server-panel--leaving' : ''}`}>
            <PanelHeader title={selectedServer.name} onBack={backFromServer} />
            <div className="server-details">
              <span className={`server-details__icon ${selectedServer.iconClass}`} aria-hidden="true">{selectedServer.icon}</span>
              <div><strong>{selectedServer.name}</strong><p>{selectedServer.description}</p></div>
            </div>
            <div className="server-channels" aria-label={`${selectedServer.name} channels`}>
              {selectedServer.channels.map((channel) => <ChannelItem active={selectedChannel?.id === channel.id} icon={channel.icon} key={channel.id} live={channel.live} name={channel.label} onClick={() => { setSelectedChannel(channel); setShowPinnedInfo(false); onChannelSelect(selectedServer.id, channel.id) }} unreadCount={channel.unread} />)}
            </div>
          </section>
        ) : null}

        {selectedChannel && selectedServer ? (
          <section className={`server-panel server-content-panel${isLeaving ? ' server-panel--leaving' : ''}`}>
            <header className="channel-header"><Button className="channel-header__back" onClick={backFromChannel}>Back</Button><div><h2># {selectedChannel.label}</h2><p>{selectedChannel.live ? 'Live community activity' : 'Global Animal World community' } · 2,481 online</p></div><Button aria-controls="pinned-information" aria-expanded={showPinnedInfo} className="channel-header__pin" aria-label="Pinned information" onClick={() => setShowPinnedInfo((isOpen) => !isOpen)}>⌖</Button></header>
            {showPinnedInfo ? <div className="pinned-info" id="pinned-information"><strong>📌 Pinned information</strong><span>Current event: Explore the mountain ridge for rare wildlife sightings.</span></div> : null}
            <ChannelContent channel={selectedChannel} />
          </section>
        ) : null}
      </div>

      {rulesServer ? (
        <Modal ariaLabelledby="server-rules-title" className="server-rules-overlay" contentClassName="server-rules" onClose={() => setRulesServer(null)} open showCloseButton={false} unstyled>
            <h2 id="server-rules-title">{rulesServer.name} Rules & Regulations</h2>
            <p>Respect other players and keep this community welcoming.</p>
            <ul className="server-rules__list"><li>No spam or abuse</li><li>No cheating or scams</li><li>Follow server-specific event rules</li></ul>
            <label className="server-rules__agreement"><input checked={hasAgreed} type="checkbox" onChange={(event) => setHasAgreed(event.target.checked)} /> I agree</label>
            <div className="server-rules__actions">
              <Button onClick={() => setRulesServer(null)}>Cancel</Button>
              <Button className="server-rules__enter" disabled={!hasAgreed} onClick={enterServer}>Enter Server</Button>
            </div>
        </Modal>
      ) : null}
    </main>
  )
}

function DesktopServerBrowser({ onHome, onNavigate, onOpenServer }: { onHome: () => void; onNavigate: (path: string) => void; onOpenServer: (id: string) => void }) {
  const { profile } = useAuth()
  const [selectedWorldId, setSelectedWorldId] = useState('battle-arena')
  const [selectorWorldIds, setSelectorWorldIds] = useState(() => desktopServerWorlds.filter((world) => world.id !== 'battle-arena').map((world) => world.id))
  const selectedWorld = desktopServerWorlds.find((world) => world.id === selectedWorldId) ?? desktopServerWorlds[0]
  const selectorWorlds = selectorWorldIds.map((worldId) => desktopServerWorlds.find((world) => world.id === worldId)).filter((world): world is DesktopServerWorld => Boolean(world))

  const selectWorld = (nextWorldId: string) => {
    if (nextWorldId === selectedWorld.id) return
    const updateWorld = () => {
      setSelectorWorldIds((worldIds) => [...worldIds.filter((worldId) => worldId !== nextWorldId), selectedWorld.id])
      setSelectedWorldId(nextWorldId)
    }
    const viewTransitionDocument = document as ViewTransitionDocument
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reducedMotion && viewTransitionDocument.startViewTransition) {
      viewTransitionDocument.startViewTransition(updateWorld)
      return
    }
    updateWorld()
  }

  return <section className="desktop-world-browser" aria-label="World servers">
    <aside className="desktop-world-sidebar" aria-label="Desktop navigation">
      <button className="desktop-world-brand" type="button" onClick={onHome}><span>♛</span><strong>Animal World</strong><small>Explore. Connect. Thrive.</small></button>
      <nav className="desktop-world-nav" aria-label="Primary navigation">
        <button aria-current="page" className="is-active" type="button"><span>◎</span>Servers</button>
        <button type="button" onClick={onHome}><span>⌂</span>Home</button>
        <button type="button" onClick={() => onNavigate('/friends')}><span>♧</span>Friends</button>
        <button type="button" onClick={() => onNavigate('/friends/maya')}><span>▣</span>Chat</button>
        <button type="button" onClick={() => onNavigate('/watch')}><span>◉</span>Watch</button>
        <button type="button" onClick={() => onNavigate('/profile')}><span>♙</span>Profile</button>
        <button type="button" onClick={() => onNavigate('/settings')}><span>⚙</span>Settings</button>
      </nav>
      <div className="desktop-world-presence"><span>● Online now</span><strong>24,681</strong><small>Players worldwide</small></div>
    </aside>
    <div className="desktop-world-content">
      <header className="desktop-world-header"><div className="desktop-world-search">⌕ <span>Search players, worlds or topics…</span></div><div className="desktop-world-account"><span>◎<small>Worldwide</small></span><button aria-label="Notifications" type="button">♧<b>3</b></button><button aria-label="Profile" type="button" onClick={() => onNavigate('/profile')}>{profile?.avatar ?? '🐺'} <strong>{profile?.username ?? 'WildHunter'}</strong>⌄</button></div></header>
      <div className="desktop-world-stage">
        <article className={`desktop-world-hero desktop-world-hero--${selectedWorld.accent}`} style={{ '--world-art': `url(${artworkByWorldId[selectedWorld.id]})`, viewTransitionName: `world-${selectedWorld.id}` } as CSSProperties}>
          <div className="desktop-world-hero__content"><span className="desktop-world-emblem">{selectedWorld.icon}</span><h1>{selectedWorld.name}</h1><h2>{selectedWorld.tagline}</h2><p>{selectedWorld.description}</p><div className="desktop-world-facts"><span>♟ {selectedWorld.onlineCount}<small>Players Online</small></span><span>♛ Top Rank<small>Predator King</small></span><span>⌖ Region<small>Worldwide</small></span></div><Button className="desktop-world-cta" onClick={() => onOpenServer(selectedWorld.serverId)}>{selectedWorld.ctaLabel} <b>›</b></Button></div>
        </article>
        <section className="desktop-world-carousel" aria-label="Explore other worlds"><h2>Explore other worlds</h2><div className="desktop-world-cards">{selectorWorlds.map((world) => <WorldCard artwork={artworkByWorldId[world.id]} key={world.id} onSelect={() => selectWorld(world.id)} thumbnailPosition={thumbnailPositionByWorldId[world.id]} world={world} />)}</div></section>
        <section className="desktop-world-support" aria-label="World information"><article><span className="desktop-world-support__icon">♛</span><div><h2>Arena status</h2><strong>Season 3 is live!</strong><p>Climb the ranks and earn exclusive rewards.</p></div><Button onClick={() => onOpenServer(selectedWorld.serverId)}>Leaderboard ›</Button></article><article><span className="desktop-world-support__icon">⚔</span><div><h2>Daily tip</h2><p>Learn your animal’s strengths and weaknesses. Strategy and timing are key.</p></div></article><article><div><h2>Rules of the arena</h2><p>● Be respectful and play fair.<br />● No cheating or exploiting.<br />● Report any issues.</p></div><Button onClick={() => onOpenServer(selectedWorld.serverId)}>View all rules ›</Button></article></section>
      </div>
    </div>
  </section>
}

function WorldCard({ artwork, onSelect, thumbnailPosition, world }: { artwork: string; onSelect: () => void; thumbnailPosition: string; world: DesktopServerWorld }) {
  return <button aria-label={`Select ${world.name}`} className={`desktop-world-card desktop-world-card--${world.accent}`} style={{ viewTransitionName: `world-${world.id}` } as CSSProperties} type="button" onClick={onSelect}>
    <span className="desktop-world-card__image"><img alt="" src={artwork} style={{ objectPosition: thumbnailPosition }} /><span className="desktop-world-card__shade" /><span className="desktop-world-card__icon">{world.icon}</span></span>
    <strong>{world.name}</strong>
  </button>
}

function PanelHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return <header className="server-panel__header"><h2>{title}</h2><Button onClick={onBack}>Back</Button></header>
}

function ChannelContent({ channel }: { channel: ServerChannel }) {
  if (channel.id === 'leaderboard') return <div className="channel-content"><div className="leaderboard-list">{leaderboardEntries.map(({ rank, name, score }) => <p key={rank}><b>#{rank}</b><span>{name}</span><strong>{score}</strong></p>)}</div></div>
  return <div className="channel-content">{channel.live ? <span className="channel-live">● LIVE</span> : null}{channel.placeholder.map((line, index) => <article className="channel-post" key={line}><span className="channel-post__avatar">{index === 0 ? '🤖' : index === 1 ? '🐾' : '🌿'}</span><div><strong>{index === 0 ? channel.live ? 'Spawn Bot' : 'Information Bot' : index === 1 ? 'Maya Rivers' : 'Event Bot'}</strong><p>{line}</p><time>{index + 2}m ago</time></div></article>)}</div>
}
