import { useState } from 'react'
import './App.css'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { TaskStats } from './components/TaskStats'
import { defaultTaskColor } from './data/taskColors'
import { useLocalStorage } from './hooks/useLocalStorage'

const initialFormState = {
  title: '',
  description: '',
  color: defaultTaskColor,
}

function createTask(formValues) {
  return {
    id: crypto.randomUUID(),
    title: formValues.title.trim(),
    description: formValues.description.trim(),
    color: formValues.color,
    completed: false,
    createdAt: new Date().toISOString(),
  }
}

function App() {
  const [tasks, setTasks] = useLocalStorage('att-react:tasks', [])
  const [formValues, setFormValues] = useState(initialFormState)
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = tasks.length - completedTasks
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredTasks = normalizedSearchTerm
    ? tasks.filter((task) =>
        task.title.toLowerCase().includes(normalizedSearchTerm),
      )
    : tasks

  function updateForm(field, value) {
    setFormValues((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  function resetForm() {
    setFormValues(initialFormState)
    setEditingTaskId(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formValues.title.trim()) {
      return
    }

    if (editingTaskId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                title: formValues.title.trim(),
                description: formValues.description.trim(),
                color: formValues.color,
              }
            : task,
        ),
      )
    } else {
      setTasks((currentTasks) => [createTask(formValues), ...currentTasks])
    }

    resetForm()
  }

  function handleEdit(task) {
    setEditingTaskId(task.id)
    setFormValues({
      title: task.title,
      description: task.description,
      color: task.color,
    })
  }

  function handleDelete(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )

    if (taskId === editingTaskId) {
      resetForm()
    }
  }

  function handleToggle(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    )
  }

  return (
    <main className="app-shell">
      <section className="hero-banner">
        <div className="hero-banner__content">
          <span className="hero-banner__eyebrow">Projeto React</span>
          <h1>Lista de tarefas com cores personalizadas</h1>
          <p>
            Organize sua rotina com componentes separados, sem backend e com
            salvamento local no navegador.
          </p>
        </div>
        <div className="hero-banner__card">
          <strong>Painel rapido</strong>
          <span>{tasks.length} tarefas registradas</span>
          <span>{pendingTasks} ainda em andamento</span>
        </div>
      </section>

      <TaskStats
        total={tasks.length}
        completed={completedTasks}
        pending={pendingTasks}
      />

      <section className="workspace">
        <TaskForm
          formValues={formValues}
          isEditing={Boolean(editingTaskId)}
          onCancel={resetForm}
          onFieldChange={updateForm}
          onSubmit={handleSubmit}
        />

        <TaskList
          onDelete={handleDelete}
          onEdit={handleEdit}
          onSearchChange={setSearchTerm}
          onToggle={handleToggle}
          searchTerm={searchTerm}
          tasks={filteredTasks}
          totalTasks={tasks.length}
        />
      </section>
    </main>
  )
}

export default App
