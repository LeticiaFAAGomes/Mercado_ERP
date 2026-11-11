import { useState } from 'react'
import { Produto } from '../modalProduto/ModalProduto'
import styles from './ModalRegistrarPerda.module.scss'

interface Props {
  produtos: Produto[]
  onClose: () => void
  onSave: (id: number, quantidade: number, motivo: string) => void
}

export default function ModalRegistrarPerda({ produtos, onClose, onSave }: Props) {
  const [produtoId, setProdutoId] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [motivo, setMotivo] = useState('')
  const [observacao, setObservacao] = useState('')

  const produtoSelecionado = produtos.find((p) => p.id === Number(produtoId))

  function salvar() {
    const quantidadeNumero = Number(quantidade)

    if (!produtoSelecionado || quantidadeNumero <= 0) {
      alert('Selecione um produto e informe uma quantidade válida.')
      return
    }

    if (quantidadeNumero > produtoSelecionado.estoque) {
      alert('A quantidade informada é maior que o estoque disponível.')
      return
    }

    if (!motivo) {
      alert('Selecione o motivo da perda.')
      return
    }

    onSave(
      produtoSelecionado.id,
      quantidadeNumero,
      `${motivo}${observacao ? ` - ${observacao}` : ''}`
    )

    onClose()
  }

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <div>
            <h2>Registrar perda</h2>
            <p>Registre produtos danificados, vencidos ou inutilizados.</p>
          </div>
          <button type="button" onClick={onClose}>
            ×
          </button>
        </header>

        <main className={styles.conteudo}>
          <label>
            Produto
            <select value={produtoId} onChange={(e) => setProdutoId(e.target.value)}>
              <option value="">Selecione um produto</option>
              {produtos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.descricao}
                </option>
              ))}
            </select>
          </label>

          {produtoSelecionado && (
            <div className={styles.disponivel}>
              Estoque disponível:{' '}
              <strong>
                {produtoSelecionado.estoque} {produtoSelecionado.unidade}
              </strong>
            </div>
          )}

          <label>
            Quantidade perdida
            <input
              type="number"
              min="1"
              max={produtoSelecionado?.estoque}
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="Informe a quantidade"
            />
          </label>

          <label>
            Motivo da perda
            <select value={motivo} onChange={(e) => setMotivo(e.target.value)}>
              <option value="">Selecione o motivo</option>
              <option value="Produto vencido">Produto vencido</option>
              <option value="Produto danificado">Produto danificado</option>
              <option value="Avaria">Avaria</option>
              <option value="Extravio">Extravio</option>
              <option value="Outro">Outro</option>
            </select>
          </label>

          <label>
            Observações
            <textarea
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
              placeholder="Informações adicionais (opcional)"
            />
          </label>
        </main>

        <footer className={styles.footer}>
          <button type="button" className={styles.cancelar} onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className={styles.salvar} onClick={salvar}>
            Registrar perda
          </button>
        </footer>
      </div>
    </div>
  )
}
