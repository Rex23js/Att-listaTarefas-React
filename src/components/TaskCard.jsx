import { getContrastingTextColor, hexToRgba } from '../utils/colors'

const createdAtFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
})

export function TaskCard({ onDelete, onEdit, onToggle, task }) {
  const cardStyles = {
    '--task-accent': task.color,
    '--task-accent-soft': hexToRgba(task.color, 0.16),
    '--task-accent-border': hexToRgba(task.color, 0.36),
    '--task-status-text': getContrastingTextColor(task.color),
  }

  return (
    <article
      className={`task-card ${task.completed ? 'is-complete' : ''}`}
      style={cardStyles}
    >
      <div className="task-card__top">
        <div>
          <span className="task-card__status">
            {task.completed ? 'Concluida' : 'Pendente'}
          </span>
          <h3>{task.title}</h3>
        </div>

        <div className="task-card__actions">
          <button
            className="button-icon"
            onClick={() => onEdit(task)}
            type="button"
          >
            Editar
          </button>
          <button
            className="button-icon is-danger"
            onClick={() => onDelete(task.id)}
            type="button"
          >
            Excluir
          </button>
        </div>
      </div>

      <p className={task.description ? '' : 'task-card__empty'}>
        {task.description || 'Sem descricao informada.'}
      </p>

      <div className="task-card__footer">
        <button
          className="button-toggle"
          onClick={() => onToggle(task.id)}
          type="button"
        >
          {task.completed ? 'Reabrir tarefa' : 'Marcar como concluida'}
        </button>
        <span className="task-card__date">
          Criada em {createdAtFormatter.format(new Date(task.createdAt))}
        </span>
      </div>
    </article>
  )
}
