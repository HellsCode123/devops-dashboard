import {
  Plus, ArrowUpRight, Activity, Boxes, Server, Zap, ChevronDown,
  MoreHorizontal, ArrowRight, Cpu, HardDrive, RefreshCw
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'
import ProjectCard from './ProjectCard.jsx'
import ContainerStatus from './ContainerStatus.jsx'
import Pipeline from './Pipeline.jsx'

function StatCard({ label, value, change, icon: Icon, tone, footnote }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={17} /></span></div><div className="stat-value-row"><strong>{value}</strong><span className="stat-change">{change}</span></div><small>{footnote}</small></article>
}

function UsageChart({ data }) {
  return <div className="chart-area"><div className="chart-legend"><span><i className="legend-cpu" /> CPU usage</span><span><i className="legend-memory" /> Memory usage</span><button>Last 9 hours <ChevronDown size={13} /></button></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{ top: 10, right: 8, left: -25, bottom: 0 }}><defs><linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b7cff" stopOpacity={0.22} /><stop offset="100%" stopColor="#8b7cff" stopOpacity={0} /></linearGradient><linearGradient id="memFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38c9a5" stopOpacity={0.14} /><stop offset="100%" stopColor="#38c9a5" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#242b3d" strokeDasharray="3 5" vertical={false} /><XAxis dataKey="time" tick={{ fill: '#778198', fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#778198', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" /><Tooltip contentStyle={{ background: '#171e30', border: '1px solid #303950', borderRadius: 10, color: '#f4f6fc', fontSize: 12 }} /><Area type="monotone" dataKey="cpu" name="CPU" stroke="#9586ff" strokeWidth={2} fill="url(#cpuFill)" /><Area type="monotone" dataKey="memory" name="Memory" stroke="#38c9a5" strokeWidth={2} fill="url(#memFill)" /></AreaChart></ResponsiveContainer></div></div>
}

export default function Dashboard({ activePage, projects, allProjects, containers, chartData, onAddProject, onToggleContainer }) {
  const pageTitle = activePage === 'Overview' ? 'Good morning, Jordan 👋' : activePage
  const running = containers.filter(item => item.status === 'Running').length
  return (
    <div className="page-content">
      <section className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> ALL SYSTEMS OPERATIONAL</div><h1>{pageTitle}</h1><p>Here's what's happening across your infrastructure today.</p></div><div className="welcome-actions"><button className="button-secondary"><RefreshCw size={15} /> Refresh</button><button className="button-primary" onClick={onAddProject}><Plus size={16} /> New project</button></div></section>

      <section className="stats-grid">
        <StatCard label="Total projects" value={String(allProjects.length + 5).padStart(2, '0')} change="+2 this month" icon={Boxes} tone="purple" footnote="Across all repositories" />
        <StatCard label="Active deployments" value="12" change="+3 this week" icon={Zap} tone="green" footnote="Production & staging" />
        <StatCard label="Running containers" value={`${running + 14}`} change={`${running} in this demo`} icon={Server} tone="blue" footnote="Across 4 worker nodes" />
        <StatCard label="Build success rate" value="96.8%" change="+1.2%" icon={Activity} tone="orange" footnote="Last 30 days" />
      </section>

      <section className="section-block">
        <div className="section-heading"><div><h2>Your projects</h2><p>Track builds and deployment health across your repositories.</p></div><button className="text-button" onClick={onAddProject}>Create project <ArrowUpRight size={15} /></button></div>
        <div className="projects-grid">
          {projects.length ? projects.map((project, index) => <ProjectCard project={project} key={`${project.name}-${index}`} />) : <div className="empty-state">No projects match your search.</div>}
          <button className="add-project-card" onClick={onAddProject}><span><Plus size={19} /></span><strong>Create a new project</strong><small>Connect a repository to get started</small></button>
        </div>
      </section>

      <section className="lower-grid">
        <div className="panel pipeline-panel"><div className="panel-heading"><div><h2>Deployment pipeline</h2><p>Latest production workflow</p></div><button className="subtle-icon"><MoreHorizontal size={19} /></button></div><Pipeline /></div>
        <div className="panel resource-panel"><div className="panel-heading"><div><h2>Resource usage</h2><p>Cluster performance overview</p></div><button className="subtle-icon"><MoreHorizontal size={19} /></button></div><UsageChart data={chartData} /><div className="resource-footer"><span><Cpu size={14} /> Avg. CPU <strong>42.6%</strong></span><span><HardDrive size={14} /> Avg. memory <strong>54.2%</strong></span></div></div>
      </section>

      <section className="panel containers-panel"><div className="panel-heading"><div><h2>Container overview</h2><p>Monitor and manage your running Docker containers.</p></div><button className="text-button">View all containers <ArrowRight size={15} /></button></div><ContainerStatus containers={containers} onToggle={onToggleContainer} /></section>
      <footer className="page-footer"><span>ForgeOps Dashboard <span className="footer-dot">·</span> Demo data for learning</span><span>Last updated just now</span></footer>
    </div>
  )
}