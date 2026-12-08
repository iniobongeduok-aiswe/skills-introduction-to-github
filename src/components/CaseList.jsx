function formatDate(date) {
  if (!date) return 'No follow-up'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en', {
    month: 'short',
    day: 'numeric',
  })
}

export function CaseCard({ supportCase, onEdit, onDelete }) {
  const initials = supportCase.customer
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <article className="case-card">
      <div className="case-card-main">
        <div className="case-card-title-line">
          <span className="case-id">#{supportCase.id.replace('case-', '')}</span>
          <h3>{supportCase.subject}</h3>
        </div>
        <div className="case-customer">
          <span className="avatar avatar-small" aria-hidden="true">{initials}</span>
          <span>{supportCase.customer}</span>
          <span className="case-separator" aria-hidden="true">·</span>
          <span>{supportCase.assignee}</span>
        </div>
        {supportCase.notes && <p className="case-note">{supportCase.notes}</p>}
      </div>
      <div className="case-card-meta">
        <span className={`priority-badge priority-${supportCase.priority.toLowerCase()}`}>
          <span className="priority-dot" aria-hidden="true" />
          {supportCase.priority}
        </span>
        <span className={`status-badge status-${supportCase.status.toLowerCase()}`}>
          {supportCase.status}
        </span>
        <span className="follow-up">
          <span aria-hidden="true">◷</span>
          {formatDate(supportCase.followUpDate)}
        </span>
        <div className="case-actions">
          <button
            className="text-button"
            onClick={() => onEdit(supportCase)}
            type="button"
            aria-label={`Edit case ${supportCase.id.replace('case-', '')}`}
          >
            Edit
          </button>
          <button
            className="icon-button delete-button"
            onClick={() => onDelete(supportCase.id)}
            type="button"
            aria-label={`Delete case ${supportCase.id.replace('case-', '')}`}
            title="Delete case"
          >
            ×
          </button>
        </div>
      </div>
    </article>
  )
}

export default function CaseList({ cases, onEdit, onDelete, emptyMessage }) {
  if (cases.length === 0) {
    return <div className="empty-state">{emptyMessage || 'No cases match your filters.'}</div>
  }

  return (
    <div className="case-list">
      {cases.map((supportCase) => (
        <CaseCard
          key={supportCase.id}
          supportCase={supportCase}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
