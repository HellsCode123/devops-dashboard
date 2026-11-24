import {
  Command, LayoutDashboard, FolderKanban, Workflow, Container,
  Activity, Settings, HelpCircle, ChevronDown, Plus
} from 'lucide-react'

const navigation = [
  { title: 'OVERVIEW', items: [{ name: 'Overview', icon: LayoutDashboard }] },
  { title: 'WORKSPACE', items: [
    { name: 'Projects', icon: FolderKanban, count: '8' },
    { name: 'Pipelines', icon: Workflow },
    { name: 'Containers', icon: Container },
    { name: 'Monitoring', icon: Activity },
  ]},
]

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Command size={19} /></div><span>forge<span className="brand-light">ops</span></span><span className="brand-tag">BETA</span></div>
      <button className="workspace-switch">
        <span className="workspace-icon">A</span>
        <span><strong>Acme Corporation</strong><small>Enterprise workspace</small></span>
        <ChevronDown size={15} />
      </button>
      <div className="sidebar-nav">
        {navigation.map(group => <div className="nav-group" key={group.title}>
          <div className="nav-label">{group.title}</div>
          {group.items.map(item => {
            const Icon = item.icon
            return <button key={item.name} className={`nav-item ${activePage === item.name ? 'active' : ''}`} onClick={() => onNavigate(item.name)}>
              <Icon size={17} /><span>{item.name}</span>{item.count && <small>{item.count}</small>}
            </button>
          })}
        </div>)}
      </div>
      <div className="sidebar-bottom">
        <div className="usage-card"><div className="usage-heading"><span>Build minutes</span><strong>68%</strong></div><div className="usage-track"><i /></div><small>6,820 of 10,000 used</small></div>
        <button className="nav-item"><Settings size={17} /><span>Settings</span></button>
        <button className="nav-item"><HelpCircle size={17} /><span>Help & support</span></button>
        <div className="sidebar-user"><span className="avatar">JD</span><span><strong>Jordan Davis</strong><small>jordan@acme.io</small></span><button aria-label="More account options">···</button></div>
      </div>
    </aside>
  )
}