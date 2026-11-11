import Btn from '../btn/Btn'
import styles from './Toolbar.module.scss'

interface SelectInfo {
  label: string
  valores: string[]
}

interface BotaoInfo {
  info: string
  classe: string
  onClick?: () => void
}

interface ToolbarProps {
  busca?: {
    placeholder: string
    valor?: string
    onChange?: (valor: string) => void
  }
  selects?: SelectInfo[]
  botoes?: BotaoInfo[]
  valoresFiltros?: Record<string, string>
  onFiltroChange?: (label: string, valor: string) => void
}

export default function Toolbar({
  busca,
  selects = [],
  botoes = [],
  valoresFiltros = {},
  onFiltroChange
}: ToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.filtros}>
        {busca && (
          <input
            type="search"
            placeholder={busca.placeholder}
            value={busca.valor}
            onChange={(e) => busca.onChange?.(e.target.value)}
            className={styles.busca}
          />
        )}

        {selects.map((select) => (
          <select
            key={select.label}
            value={valoresFiltros[select.label] ?? ''}
            onChange={(e) => onFiltroChange?.(select.label, e.target.value)}
          >
            <option value="">{select.label}</option>

            {select.valores.map((valor) => (
              <option key={valor} value={valor}>
                {valor}
              </option>
            ))}
          </select>
        ))}
      </div>

      <div className={styles.botoes}>
        {botoes.map((botao) => (
          <Btn key={botao.info} btnInfo={botao} onClick={botao.onClick} />
        ))}
      </div>
    </div>
  )
}
