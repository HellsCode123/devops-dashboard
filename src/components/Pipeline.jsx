import { Check, X, LoaderCircle, Clock3, GitCommitHorizontal, ArrowUpRight } from 'lucide-react'

const stages = [
  { name: 'Source', detail: 'Commit detected', state: 'done', time: '0:08' },
  { name: 'Build', detail: 'Docker image build', state: 'done', time: '1:24' },
  { name: 'Test', detail: 'Unit & integration', state: 'running', time: '0:42' },
  { name: 'Deploy', detail: 'Production rollout', state: 'pending', time: '—' },
]

export default function Pipeline() {
  return (
    <div className="pipeline-content">
      <div className="pipeline-summary"><div><span className="pipeline-live"><i /> IN PROGRESS</span><h3>Production deployment</h3><p><GitCommitHorizontal size={14} /> feat: improve checkout performance <span className="commit-hash">#a82f91c</span></p></div><span className="pipeline-duration"><Clock3 size={14} /> 2m 14s</span></div>
      <div className="pipeline-stages">
        {stages.map((stage, index) => <div className="pipeline-stage" key={stage.name}>
          <div className={`stage-icon ${stage.state}`}>{stage.state === 'done' ? <Check size={16} /> : stage.state === 'running' ? <LoaderCircle size={17} /> : <Clock3 size={16} />}</div>
          {index < stages.length - 1 && <div className={`stage-connector ${stage.state === 'done' ? 'complete' : ''}`} />}
          <strong>{stage.name}</strong><small>{stage.detail}</small><span className="stage-time">{stage.time}</span>
        </div>)}
      </div>
    </div>
  )
}