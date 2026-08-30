import { useState, useEffect, useCallback } from 'react'
import EmployeeList from './EmployeeList'
import EmployeeForm from './EmployeeForm'
import * as api from '../api/employeeApi'

export default function Dashboard({ username, onLogout }) {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [message, setMessage] = useState(null)

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const fetchEmployees = useCallback(async (search = '') => {
    setLoading(true)
    try {
      const res = await api.getEmployees(search)
      setEmployees(res.data)
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to load employees', 'error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchEmployees()
  }, [fetchEmployees])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchEmployees(searchTerm)
  }

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingEmployee) {
        await api.updateEmployee(editingEmployee.id, formData)
        showMessage('Employee updated successfully')
      } else {
        await api.createEmployee(formData)
        showMessage('Employee added successfully')
      }
      setEditingEmployee(null)
      fetchEmployees(searchTerm)
    } catch (err) {
      const fieldErrors = err.response?.data?.fields
      const errorMsg = fieldErrors
        ? Object.values(fieldErrors).join(', ')
        : err.response?.data?.message || 'Operation failed'
      showMessage(errorMsg, 'error')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this employee?')) return
    try {
      await api.deleteEmployee(id)
      showMessage('Employee removed successfully')
      fetchEmployees(searchTerm)
    } catch (err) {
      showMessage(err.response?.data?.message || 'Delete failed', 'error')
    }
  }

  return (
    <div className="app-container">
      <header className="dashboard-header">
        <h1>HR Management System</h1>
        <div className="user-bar">
          <span>Signed in as <strong>{username}</strong></span>
          <button className="btn btn-secondary" onClick={onLogout}>Logout</button>
        </div>
      </header>

      {message && <div className={`toast toast-${message.type}`}>{message.text}</div>}

      <div className="main-layout">
        <div className="form-panel">
          <EmployeeForm
            onSubmit={handleCreateOrUpdate}
            editingEmployee={editingEmployee}
            onCancel={() => setEditingEmployee(null)}
          />
        </div>

        <div className="list-panel">
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by name, department, position, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => { setSearchTerm(''); fetchEmployees('') }}
            >
              Reset
            </button>
          </form>

          <EmployeeList
            employees={employees}
            onEdit={setEditingEmployee}
            onDelete={handleDelete}
            loading={loading}
          />
        </div>
      </div>
    </div>
  )
}
