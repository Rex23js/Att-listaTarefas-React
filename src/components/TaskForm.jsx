import { taskColors } from '../data/taskColors'

export function TaskForm({
  formValues,
  isEditing,
  onCancel,
  onFieldChange,
  onSubmit,
}) {
  return (
    <aside className="panel panel-form">
      <div className="panel__header">
        <div>
          <h2>{isEditing ? 'Editar tarefa' : 'Nova tarefa'}</h2>
          <p>
            Preencha os campos, escolha uma cor e organize a lista sem depender
            de backend.
          </p>
        </div>
      </div>

      <form className="task-form" onSubmit={onSubmit}>
        <div className="field-group">
          <label htmlFor="task-title">Titulo</label>
          <input
            id="task-title"
            maxLength={60}
            onChange={(event) => onFieldChange('title', event.target.value)}
            placeholder="Ex.: Revisar apresentacao"
            value={formValues.title}
          />
        </div>

        <div className="field-group">
          <label htmlFor="task-description">Descricao</label>
          <textarea
            id="task-description"
            maxLength={180}
            onChange={(event) =>
              onFieldChange('description', event.target.value)
            }
            placeholder="Adicione detalhes importantes para nao esquecer nada."
            value={formValues.description}
          />
        </div>

        <div className="field-group">
          <div className="label-row">
            <label>Cores</label>
            <span>{formValues.color}</span>
          </div>

          <div className="color-options">
            <div className="color-palette">
              {taskColors.map((colorOption) => (
                <button
                  key={colorOption.value}
                  aria-label={`Selecionar cor ${colorOption.name}`}
                  className={`color-swatch ${
                    formValues.color === colorOption.value ? 'is-active' : ''
                  }`}
                  onClick={() => onFieldChange('color', colorOption.value)}
                  style={{ '--color': colorOption.value }}
                  type="button"
                />
              ))}
            </div>

            <label className="custom-color">
              <span>
                <strong>Cor personalizada</strong>
                <span>Use qualquer tom para destacar a tarefa.</span>
              </span>
              <input
                aria-label="Escolher cor personalizada"
                onChange={(event) => onFieldChange('color', event.target.value)}
                type="color"
                value={formValues.color}
              />
            </label>
          </div>
        </div>

        <div className="form-actions">
          {isEditing ? (
            <button
              className="button button-secondary"
              onClick={onCancel}
              type="button"
            >
              Cancelar
            </button>
          ) : null}

          <button className="button button-primary" type="submit">
            {isEditing ? 'Salvar alteracoes' : 'Adicionar tarefa'}
          </button>
        </div>
      </form>
    </aside>
  )
}
