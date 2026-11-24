import { GitBranch, ArrowUpRight, MoreHorizontal, CheckCircle2, Clock3, CircleAlert, LoaderCircle } from 'lucide-react'

const statusIcon = {
  Healthy: CheckCircle2,
  Building: LoaderCircle,
  Failed: CircleAlert,
}

export default function ProjectCard({ project }) {
  const StatusIcon = statusIcon[project.status] || Clock3
  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className={`project-symbol ${project.color}`}>{project.name.slice(0, 1).toUpperCase()}</div>
        <button className="subtle-icon" aria-label={`More options for ${project.name}`}><MoreHorizontal size={19} /></button>
      </div>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="repo-line"><GitBranch size={13} /><span>{project.repo}</span><span className="branch-pill">{project.branch}</span></div>
      <div className="project-progress">
        <div className="progress-label"><span>Latest pipeline</span><strong>{project.progress}%</strong></div>
        <div className="progress-track"><i style={{ width: `${project.progress}%` }} className={project.status === 'Failed' ? 'progress-failed' : ''} /></div>
      </div>
      <div className="project-card-footer">
        <span className={`status-text ${project.status.toLowerCase()}`}><StatusIcon size={14} />{project.status}</span>
        <span className="updated-time">{project.updated}</span>
      </div>
    </article>
  )
}