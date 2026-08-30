export default function EmployeeList({ employees, onEdit, onDelete, loading }) {
  if (loading) {
    return <p className="status-text">Loading employees...</p>
  }

  if (employees.length === 0) {
    return <p className="status-text">No employees found.</p>
  }

  const formatSalary = (value) =>
    new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 }).format(value)

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Position</th>
          <th>Salary</th>
          <th>Joined</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp, index) => (
          <tr key={emp.id}>
            <td>{index + 1}</td>
            <td>{emp.fullName}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>{emp.position}</td>
            <td>{formatSalary(emp.salary)}</td>
            <td>{emp.dateJoined}</td>
            <td className="actions">
              <button className="btn btn-small btn-edit" onClick={() => onEdit(emp)}>
                Edit
              </button>
              <button className="btn btn-small btn-delete" onClick={() => onDelete(emp.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
