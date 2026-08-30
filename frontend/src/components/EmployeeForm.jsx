import { useState, useEffect } from 'react'

const emptyForm = {
  fullName: '',
  email: '',
  phoneNumber: '',
  department: '',
  position: '',
  salary: '',
  dateJoined: ''
}

export default function EmployeeForm({ onSubmit, editingEmployee, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        fullName: editingEmployee.fullName || '',
        email: editingEmployee.email || '',
        phoneNumber: editingEmployee.phoneNumber || '',
        department: editingEmployee.department || '',
        position: editingEmployee.position || '',
        salary: editingEmployee.salary ?? '',
        dateJoined: editingEmployee.dateJoined || ''
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [editingEmployee])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Email is invalid'
    if (!form.department.trim()) newErrors.department = 'Department is required'
    if (!form.position.trim()) newErrors.position = 'Position is required'
    if (form.salary === '' || Number(form.salary) < 0) newErrors.salary = 'Valid salary is required'
    if (!form.dateJoined) newErrors.dateJoined = 'Date joined is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit({ ...form, salary: Number(form.salary) })
    if (!editingEmployee) setForm(emptyForm)
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>

      <div className="form-group">
        <label>Full Name</label>
        <input type="text" name="fullName" value={form.fullName} onChange={handleChange} />
        {errors.fullName && <span className="error">{errors.fullName}</span>}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="text"
          name="phoneNumber"
          value={form.phoneNumber}
          onChange={handleChange}
          placeholder="+254 7XX XXX XXX"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Department</label>
          <input type="text" name="department" value={form.department} onChange={handleChange} />
          {errors.department && <span className="error">{errors.department}</span>}
        </div>

        <div className="form-group">
          <label>Position</label>
          <input type="text" name="position" value={form.position} onChange={handleChange} />
          {errors.position && <span className="error">{errors.position}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Salary</label>
          <input type="number" name="salary" min="0" step="0.01" value={form.salary} onChange={handleChange} />
          {errors.salary && <span className="error">{errors.salary}</span>}
        </div>

        <div className="form-group">
          <label>Date Joined</label>
          <input type="date" name="dateJoined" value={form.dateJoined} onChange={handleChange} />
          {errors.dateJoined && <span className="error">{errors.dateJoined}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingEmployee ? 'Update Employee' : 'Add Employee'}
        </button>
        {editingEmployee && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
