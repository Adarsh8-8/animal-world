import { useEffect, useRef, useState } from 'react'
import { servers, type Server, type ServerChannel } from '../data/serverData'

interface ServersPageProps {
  onHome: () => void
  serverId?: string
  channelId?: string
  onServerSelect: (id: string) => void
  onChannelSelect: (serverId: string, channelId: string) => void
  onServerBack: () => void
  onChannelBack: (serverId: string) => void
}

const exitDuration = 180

export function ServersPage({ onHome, serverId, channelId, onServerSelect, onChannelSelect, onServerBack, onChannelBack }: ServersPageProps) {
  const [selectedServer, setSelectedServer] = useState<Server | null>(null)
  const [selectedChannel, setSelectedChannel] = useState<ServerChannel | null>(null)
  const [rulesServer, setRulesServer] = useState<Server | null>(null)
  const [agreedServerIds, setAgreedServerIds] = useState<string[]>([])
  const [hasAgreed, setHasAgreed] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)
  const [tooltipServerId, setTooltipServerId] = useState<string | null>(null)
  const [showPinnedInfo, setShowPinnedInfo] = useState(false)
  const exitTimer = useRef<number | undefined>(undefined)
  const pressTimer = useRef<number | undefined>(undefined)
  const tooltipTimer = useRef<number | undefined>(undefined)
  const longPressHandled = useRef(false)

  useEffect(() => () => {
    window.clearTimeout(exitTimer.current)
    window.clearTimeout(pressTimer.current)
    window.clearTimeout(tooltipTimer.current)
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

  const showMobileTooltip = (server: Server) => {
    setTooltipServerId(server.id)
    window.clearTimeout(tooltipTimer.current)
    tooltipTimer.current = window.setTimeout(() => setTooltipServerId(null), 1800)
  }

  const startPress = (server: Server, pointerType: string) => {
    if (pointerType !== 'touch') return
    longPressHandled.current = false
    pressTimer.current = window.setTimeout(() => {
      longPressHandled.current = true
      showMobileTooltip(server)
    }, 500)
  }

  const clearPress = () => window.clearTimeout(pressTimer.current)

  return (
    <main className="servers-page">
      <header className="servers-page__header">
        <button className="servers-page__home" type="button" onClick={onHome}>‹ Home</button>
        <h1>Servers</h1>
      </header>

      <div className={`server-cascade${selectedChannel ? ' server-cascade--channel-open' : ''}`} aria-label="Servers navigation">
        <section className="server-panel server-selector" aria-label="Server list">
          <div className="server-icons">
            {servers.map((server) => (
              <button
                className="server-icon-button"
                key={server.id}
                type="button"
                aria-label={server.name}
                onClick={() => selectServer(server)}
                onPointerDown={(event) => startPress(server, event.pointerType)}
                onPointerUp={clearPress}
                onPointerCancel={clearPress}
                onPointerLeave={clearPress}
              >
                <span className={`server-icon ${server.iconClass}`} aria-hidden="true">{server.icon}</span>
                <span className={`server-tooltip${tooltipServerId === server.id ? ' server-tooltip--visible' : ''}`} role="tooltip">{server.name}</span>
              </button>
            ))}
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
              {selectedServer.channels.map((channel) => (
                <button className={`server-channel${selectedChannel?.id === channel.id ? ' server-channel--active' : ''}`} key={channel.id} type="button" onClick={() => { setSelectedChannel(channel); setShowPinnedInfo(false); onChannelSelect(selectedServer.id, channel.id) }}>
                  <span aria-hidden="true">{channel.icon}</span><span>{channel.label}</span>{channel.live ? <em>LIVE</em> : null}{channel.unread ? <i>{channel.unread}</i> : null}
                </button>
              ))}
            </div>
          </section>
        ) : null}

        {selectedChannel && selectedServer ? (
          <section className={`server-panel server-content-panel${isLeaving ? ' server-panel--leaving' : ''}`}>
            <header className="channel-header"><button className="channel-header__back" type="button" onClick={backFromChannel}>Back</button><div><h2># {selectedChannel.label}</h2><p>{selectedChannel.live ? 'Live community activity' : 'Global Animal World community' } · 2,481 online</p></div><button className="channel-header__pin" aria-label="Pinned information" type="button" onClick={() => setShowPinnedInfo((isOpen) => !isOpen)}>⌖</button></header>
            {showPinnedInfo ? <div className="pinned-info"><strong>📌 Pinned information</strong><span>Current event: Explore the mountain ridge for rare wildlife sightings.</span></div> : null}
            <ChannelContent channel={selectedChannel} />
          </section>
        ) : null}
      </div>

      {rulesServer ? (
        <div className="server-rules-overlay" role="dialog" aria-modal="true" aria-labelledby="server-rules-title">
          <section className="server-rules">
            <h2 id="server-rules-title">{rulesServer.name} Rules & Regulations</h2>
            <p>Respect other players and keep this community welcoming.</p>
            <ul className="server-rules__list"><li>No spam or abuse</li><li>No cheating or scams</li><li>Follow server-specific event rules</li></ul>
            <label className="server-rules__agreement"><input checked={hasAgreed} type="checkbox" onChange={(event) => setHasAgreed(event.target.checked)} /> I agree</label>
            <div className="server-rules__actions">
              <button type="button" onClick={() => setRulesServer(null)}>Cancel</button>
              <button className="server-rules__enter" disabled={!hasAgreed} type="button" onClick={enterServer}>Enter Server</button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  )
}

function PanelHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return <header className="server-panel__header"><h2>{title}</h2><button type="button" onClick={onBack}>Back</button></header>
}

function ChannelContent({ channel }: { channel: ServerChannel }) {
  if (channel.id === 'leaderboard') return <div className="channel-content"><div className="leaderboard-list">{[['1', 'Maya Rivers', '4,820'], ['2', 'Arjun Mehta', '4,510'], ['3', 'Zoe Patel', '4,180']].map(([rank, name, score]) => <p key={rank}><b>#{rank}</b><span>{name}</span><strong>{score}</strong></p>)}</div></div>
  return <div className="channel-content">{channel.live ? <span className="channel-live">● LIVE</span> : null}{channel.placeholder.map((line, index) => <article className="channel-post" key={line}><span className="channel-post__avatar">{index === 0 ? '🤖' : index === 1 ? '🐾' : '🌿'}</span><div><strong>{index === 0 ? channel.live ? 'Spawn Bot' : 'Information Bot' : index === 1 ? 'Maya Rivers' : 'Event Bot'}</strong><p>{line}</p><time>{index + 2}m ago</time></div></article>)}</div>
}
