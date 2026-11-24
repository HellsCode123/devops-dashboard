import { Bell, Search, ChevronDown, Menu, Command } from 'lucide-react'

export default function Navbar({ onMenu, query, onSearch }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={19} /></button>
      <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div>
      <div className="topbar-actions">
        <label className="search-box">
          <Search size={16} />
          <input value={query} onChange={e => onSearch(e.target.value)} placeholder="Search projects..." />
          <kbd><Command size={11} /> K</kbd>
        </label>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
        <div className="topbar-divider" />
        <button className="profile-button">
          <span className="avatar">JD</span>
          <span className="profile-copy"><strong>Jordan Davis</strong><small>Platform team</small></span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  )
}