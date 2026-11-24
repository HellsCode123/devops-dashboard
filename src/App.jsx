import { useState } from 'react'
import {
  Bell, Search, ChevronDown, Plus, ArrowUpRight, GitBranch,
  Activity, Boxes, CheckCircle2, Clock3, CircleAlert, Server,
  Cpu, HardDrive, MoreHorizontal, ExternalLink, Command,
  LayoutDashboard, FolderKanban, Workflow, Container, Settings,
  HelpCircle, Menu, X, Zap, ArrowRight
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid
} from 'recharts'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './components/Dashboard.jsx'

const initialProjects = [
  { name: 'Customer Portal', description: 'Customer-facing web application', repo: 'acme/customer-portal', branch: 'main', status: 'Healthy', progress: 100, updated: '4 min ago', color: 'violet' },
  { name: 'Payment Service', description: 'Transaction and billing API', repo: 'acme/payment-service', branch: 'develop', status: 'Building', progress: 72, updated: '12 min ago', color: 'blue' },
  { name: 'Inventory API', description: 'Stock and warehouse management', repo: 'acme/inventory-api', branch: 'main', status: 'Failed', progress: 35, updated: '28 min ago', color: 'orange' },
]

const initialContainers = [
  { name: 'frontend-web', image: 'nginx:1.27-alpine', host: 'worker-node-01', status: 'Running', cpu: '2.4%', memory: '128 MB', color: 'green' },
  { name: 'backend-api', image: 'node:22-alpine', host: 'worker-node-02', status: 'Running', cpu: '8.1%', memory: '346 MB', color: 'green' },
  { name: 'postgres-db', image: 'postgres:16', host: 'worker-node-03', status: 'Running', cpu: '4.7%', memory: '512 MB', color: 'green' },
  { name: 'redis-cache', image: 'redis:7-alpine', host: 'worker-node-02', status: 'Stopped', cpu: '—', memory: '—', color: 'gray' },
]

const chartData = [
  { time: '09:00', cpu: 22, memory: 38 }, { time: '10:00', cpu: 30, memory: 42 },
  { time: '11:00', cpu: 26, memory: 45 }, { time: '12:00', cpu: 43, memory: 48 },
  { time: '13:00', cpu: 36, memory: 51 }, { time: '14:00', cpu: 52, memory: 54 },
  { time: '15:00', cpu: 45, memory: 57 }, { time: '16:00', cpu: 61, memory: 59 },
  { time: '17:00', cpu: 48, memory: 62 },
]

export default function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [projects, setProjects] = useState(initialProjects)
  const [containers, setContainers] = useState(initialContainers)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')

  const addProject = () => {
    const name = window.prompt('Enter a project name:')
    if (!name?.trim()) return
    setProjects(current => [...current, {
      name: name.trim(), description: 'New project workspace',
      repo: `acme/${name.trim().toLowerCase().replaceAll(' ', '-')}`,
      branch: 'main', status: 'Healthy', progress: 100,
      updated: 'Just now', color: 'teal'
    }])
  }

  const toggleContainer = (containerName) => {
    setContainers(current => current.map(item => item.name === containerName
      ? { ...item, status: item.status === 'Running' ? 'Stopped' : 'Running', cpu: item.status === 'Running' ? '—' : '1.2%', memory: item.status === 'Running' ? '—' : '96 MB' }
      : item))
  }

  const filteredProjects = projects.filter(project =>
    `${project.name} ${project.repo}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="app-shell">
      <div className={`sidebar-wrap ${mobileOpen ? 'mobile-visible' : ''}`}>
        <Sidebar activePage={activePage} onNavigate={(page) => { setActivePage(page); setMobileOpen(false) }} />
      </div>
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
      <main className="main-area">
        <Navbar onMenu={() => setMobileOpen(true)} query={query} onSearch={setQuery} />
        <Dashboard
          activePage={activePage}
          projects={filteredProjects}
          allProjects={projects}
          containers={containers}
          chartData={chartData}
          onAddProject={addProject}
          onToggleContainer={toggleContainer}
        />
      </main>
    </div>
  )
}