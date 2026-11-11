import { useState } from 'react'
import { Produto } from '../modalProduto/ModalProduto'
import styles from './ModalAtualizarEstoque.module.scss'

interface Props {
  produtos: Produto[]
  onClose: () => void
  onSave: (id: number, quantidade: number, tipo: string) => void
}

export default function ModalAtualizarEstoque({ produtos, onClose, onSave }: Props) {
  const [produtoId, setProdutoId] = useState('')
  const [tipo, setTipo] = useState('entrada')
  const [quantidade, setQuantidade] = useState('')
  const [motivo, setMotivo] = useState('')

  function salvar() {
    const quantidadeNumero = Number(quantidade)

    if (!produtoId || !quantidadeNumero || quantidadeNumero <= 0) {
      alert('Selecione um produto e informe uma quantidade válida.')
      return
    }

    if (tipo === 'ajuste' && !motivo.trim()) {
      alert('Informe o motivo do ajuste.')
      return
    }

    onSave(Number(produtoId), quantidadeNumero, tipo)
    onClose()
  }

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <div>
            <h2>Atualizar estoque</h2>
            <p>Registre entradas ou ajustes de quantidade.</p>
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
                  {p.descricao} — {p.estoque} {p.unidade}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tipo de movimentação
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="entrada">Entrada de mercadoria</option>
              <option value="ajuste">Ajuste de estoque</option>
            </select>
          </label>

          <label>
            {tipo === 'entrada' ? 'Quantidade recebida' : 'Quantidade a ajustar'}
            <input
              type="number"
              min="1"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="Informe a quantidade"
            />
          </label>

          {tipo === 'ajuste' && (
            <label>
              Motivo do ajuste
              <textarea
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                placeholder="Descreva o motivo"
              />
            </label>
          )}

          {tipo === 'entrada' && (
            <p className={styles.observacao}>
              Para registrar lote, validade e custo da mercadoria, será necessário complementar esta
              entrada com os dados do lote.
            </p>
          )}
        </main>

        <footer className={styles.footer}>
          <button type="button" className={styles.cancelar} onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className={styles.salvar} onClick={salvar}>
            Confirmar movimentação
          </button>
        </footer>
      </div>
    </div>
  )
}
