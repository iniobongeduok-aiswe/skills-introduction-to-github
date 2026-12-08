import { useEffect, useRef, useState } from 'react'

const emptyCase = {
  subject: '',
  customer: '',
  priority: 'Medium',
  status: 'Open',
  assignee: 'Jamie Chen',
  followUpDate: '',
  notes: '',
}

export default function CaseForm({ supportCase, onSave, onClose }) {
  const [formData, setFormData] = useState(supportCase || emptyCase)
  const dialogRef = useRef(null)
  const subjectRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    subjectRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  function updateField(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave(formData)
  }

  return (
      <dialog
        aria-labelledby="case-form-title"
        className="case-modal"
        onCancel={(event) => {
          event.preventDefault()
          onClose()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
        ref={dialogRef}
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">CASE DETAILS</p>
            <h2 id="case-form-title">{supportCase ? 'Edit case' : 'Create a case'}</h2>
          </div>
          <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close form">
            ×
          </button>
        </div>

        <form className="case-form" onSubmit={handleSubmit}>
          <label className="field-full">
            Case subject
            <input
              ref={subjectRef}
              name="subject"
              onChange={updateField}
              placeholder="What does the customer need help with?"
              required
              value={formData.subject}
            />
          </label>

          <label>
            Customer name
            <input
              name="customer"
              onChange={updateField}
              placeholder="e.g. Alex Morgan"
              required
              value={formData.customer}
            />
          </label>
          <label>
            Assigned to
            <select name="assignee" onChange={updateField} value={formData.assignee}>
              <option>Jamie Chen</option>
              <option>Morgan Patel</option>
              <option>Taylor Kim</option>
              <option>Support team</option>
            </select>
          </label>
          <label>
            Priority
            <select name="priority" onChange={updateField} value={formData.priority}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
          <label>
            Status
            <select name="status" onChange={updateField} value={formData.status}>
              <option>Open</option>
              <option>Pending</option>
              <option>Resolved</option>
            </select>
          </label>
          <label>
            Follow-up date
            <input
              name="followUpDate"
              onChange={updateField}
              type="date"
              value={formData.followUpDate}
            />
          </label>
          <label className="field-full">
            Case notes
            <textarea
              name="notes"
              onChange={updateField}
              placeholder="Add helpful context or the next step..."
              rows="3"
              value={formData.notes}
            />
          </label>
          <div className="form-actions field-full">
            <button className="button button-secondary" onClick={onClose} type="button">Cancel</button>
            <button className="button button-primary" type="submit">
              {supportCase ? 'Save changes' : 'Create case'}
            </button>
          </div>
        </form>
      </dialog>
  )
}
