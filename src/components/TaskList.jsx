import { TaskCard } from './TaskCard'

export function TaskList({
  onDelete,
  onEdit,
  onSearchChange,
  onToggle,
  searchTerm,
  tasks,
  totalTasks,
}) {
  const hasTasks = totalTasks > 0
  const hasFilteredResults = tasks.length > 0

  return (
    <section className="panel panel-list">
      <div className="panel__header">
        <div>
          <h2>Suas tarefas</h2>
          <p>
            {searchTerm
              ? `Mostrando ${tasks.length} de ${totalTasks} tarefas pelo titulo.`
              : 'Edite, conclua ou exclua cada item quando precisar.'}
          </p>
        </div>

        <div className="panel__controls">
          <label className="search-field" htmlFor="task-search">
            <span>Buscar por titulo</span>
            <input
              id="task-search"
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Digite o titulo da tarefa"
              value={searchTerm}
            />
          </label>

          {searchTerm ? (
            <button
              className="button button-secondary search-clear"
              onClick={() => onSearchChange('')}
              type="button"
            >
              Limpar
            </button>
          ) : null}
        </div>
      </div>

      <div className="panel-list__body">
        {hasFilteredResults ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              onDelete={onDelete}
              onEdit={onEdit}
              onToggle={onToggle}
              task={task}
            />
          ))
        ) : (
          <div className="empty-state">
            <strong>
              {hasTasks
                ? 'Nenhuma tarefa encontrada'
                : 'Nenhuma tarefa cadastrada'}
            </strong>
            <p>
              {hasTasks
                ? 'Tente buscar por outro titulo para localizar a tarefa desejada.'
                : 'Use o formulario ao lado para criar sua primeira tarefa com uma cor personalizada.'}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
