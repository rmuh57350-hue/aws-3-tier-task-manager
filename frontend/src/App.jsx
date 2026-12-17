
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState('All')
  const [activePage, setActivePage] = useState('Dashboard')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchTasks() {
    try {
      setError('')
      const response = await fetch('/api/tasks')

      if (!response.ok) {
        throw new Error('Failed to load tasks')
      }

      const data = await response.json()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const total = tasks.length
  const completed = tasks.filter(task => task.completed).length
  const pending = total - completed

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Completed') return task.completed
    if (filter === 'Pending') return !task.completed
    return true
  })

  async function addTask(e) {
    e.preventDefault()

    if (!newTask.trim()) return

    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTask.trim(),
          description: description.trim(),
          completed: false,
        }),
      })

      if (!response.ok) throw new Error('Failed to create task')

      setNewTask('')
      setDescription('')
      await fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  async function toggleTask(task) {
    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: task.title,
          description: task.description || '',
          completed: !task.completed,
        }),
      })

      if (!response.ok) throw new Error('Failed to update task')

      await fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete task')

      await fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>TaskFlow</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          <button
            className={activePage === 'Dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Dashboard')}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={activePage === 'My Tasks' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('My Tasks')}
          >
            <span>☑</span> My Tasks
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">R</div>
            <div>
              <strong>Rashid</strong>
              <small>Personal workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Workspace / {activePage}</span>
          <span className="date-label">Task Management</span>
        </header>

        <section className="dashboard">
          <div className="welcome">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>{activePage === 'Dashboard' ? 'Dashboard' : 'My Tasks'}</h1>
              <p className="subtitle">Manage your work and track your progress.</p>
            </div>
            <div className="today-label">● Your workspace</div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">▦</div>
              <p>Total Tasks</p>
              <h2>{total}</h2>
              <small>All your tasks</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">◷</div>
              <p>Pending Tasks</p>
              <h2>{pending}</h2>
              <small>Waiting to be completed</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">✓</div>
              <p>Completed Tasks</p>
              <h2>{completed}</h2>
              <small>Successfully finished</small>
            </div>
          </div>

          <section className="task-section">
            <div className="section-header">
              <div>
                <h2>My Tasks</h2>
                <p>Organize and manage your daily activities.</p>
              </div>
              <span className="task-count">{total} tasks</span>
            </div>

            <form className="add-task-form" onSubmit={addTask}>
              <input
                type="text"
                placeholder="Enter task title..."
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                required
              />

              <textarea
                placeholder="Enter task description..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />

              <button type="submit">+ Add Task</button>
            </form>

            {error && <p role="alert">{error}</p>}

            <div className="filters">
              {['All', 'Pending', 'Completed'].map(item => (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? 'filter-btn selected' : 'filter-btn'}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="task-list">
              {loading ? (
                <div className="empty-state">Loading tasks...</div>
              ) : filteredTasks.length === 0 ? (
                <div className="empty-state">No tasks found. Add a new task to get started.</div>
              ) : (
                filteredTasks.map(task => (
                  <div className="task-row" key={task.id}>
                    <button
                      type="button"
                      className={task.completed ? 'check completed-check' : 'check'}
                      onClick={() => toggleTask(task)}
                      aria-label="Toggle task completion"
                    >
                      {task.completed ? '✓' : ''}
                    </button>

                    <div className="task-info">
                      <strong className={task.completed ? 'task-done' : ''}>
                        {task.title}
                      </strong>
                      {task.description && <small>{task.description}</small>}
                    </div>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                      aria-label="Delete task"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          <footer className="footer">
            TaskFlow · Task Management System
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
