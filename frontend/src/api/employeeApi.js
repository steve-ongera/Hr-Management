import client from './client'

export const getEmployees = (search = '') =>
  client.get('/employees', { params: search ? { search } : {} })

export const getEmployeeById = (id) => client.get(`/employees/${id}`)

export const createEmployee = (employee) => client.post('/employees', employee)

export const updateEmployee = (id, employee) => client.put(`/employees/${id}`, employee)

export const deleteEmployee = (id) => client.delete(`/employees/${id}`)
