import { Container, MoreHorizontal, Play, Square, Cpu, MemoryStick } from 'lucide-react'

export default function ContainerStatus({ containers, onToggle }) {
  return (
    <div className="table-wrap">
      <table className="container-table">
        <thead><tr><th>CONTAINER</th><th>STATUS</th><th>CPU</th><th>MEMORY</th><th>HOST</th><th /></tr></thead>
        <tbody>
          {containers.map(item => <tr key={item.name}>
            <td><div className="container-name"><span className="container-icon"><Container size={16} /></span><span><strong>{item.name}</strong><small>{item.image}</small></span></div></td>
            <td><span className={`table-status ${item.status.toLowerCase()}`}><i />{item.status}</span></td>
            <td className="metric-cell">{item.cpu}</td>
            <td className="metric-cell">{item.memory}</td>
            <td className="host-cell">{item.host}</td>
            <td><button className="container-action" onClick={() => onToggle(item.name)} title={item.status === 'Running' ? 'Stop demo container' : 'Start demo container'}>{item.status === 'Running' ? <Square size={14} /> : <Play size={14} />}</button></td>
          </tr>)}
        </tbody>
      </table>
    </div>
  )
}