import { useState } from 'react'
import styles from './ModalProduto.module.scss'

export interface Produto {
  id: number
  codigo: string
  gtin: string
  descricao: string
  ncm: string
  fornecedor: string
  fabricante: string
  unidade: string
  estoque: number
  estoqueMinimo: number
  marca: string
  categoria: string
  peso: string
  origem: string
  regimeTributario: string
  cstCsosn: string
  aliquotaIcms: string
  classificacao: string
}

interface ModalProdutoProps {
  onClose: () => void
  onSave: (produto: Produto) => void
  produtoEdicao?: Produto | null
}

const etapas = [
  'Identificação',
  'Fornecedor',
  'Estoque',
  'Características',
  'Impostos',
  'Classificação'
]

const fornecedores = ['Fornecedor A', 'Fornecedor B', 'Fornecedor C']

const estadoInicial: Omit<Produto, 'id' | 'codigo'> = {
  gtin: '',
  descricao: '',
  ncm: '',
  fornecedor: '',
  fabricante: '',
  unidade: 'UN',
  estoque: 0,
  estoqueMinimo: 0,
  marca: '',
  categoria: '',
  peso: '',
  origem: '0',
  regimeTributario: '',
  cstCsosn: '',
  aliquotaIcms: '',
  classificacao: ''
}

export default function ModalProduto({ onClose, onSave, produtoEdicao }: ModalProdutoProps) {
  const [etapa, setEtapa] = useState(0)

  const [form, setForm] = useState({
    ...estadoInicial,
    ...(produtoEdicao ?? {})
  })

  function alterar(campo: string, valor: string | number) {
    setForm((anterior) => ({
      ...anterior,
      [campo]: valor
    }))
  }

  function validarEtapa() {
    if (etapa === 0 && !form.descricao.trim()) {
      alert('Informe a descrição do produto.')
      return false
    }

    if (etapa === 1 && !form.fornecedor) {
      alert('Selecione um fornecedor.')
      return false
    }

    if (etapa === 2 && (Number(form.estoque) < 0 || Number(form.estoqueMinimo) < 0)) {
      alert('As quantidades não podem ser negativas.')
      return false
    }

    return true
  }

  function avancar() {
    if (!validarEtapa()) return

    setEtapa((anterior) => Math.min(anterior + 1, etapas.length - 1))
  }

  function voltar() {
    setEtapa((anterior) => Math.max(anterior - 1, 0))
  }

  function salvar() {
    if (!validarEtapa()) return

    const produto: Produto = {
      ...form,
      id: produtoEdicao?.id ?? Date.now(),
      codigo: produtoEdicao?.codigo ?? `PROD${Date.now()}`,
      estoque: Number(form.estoque),
      estoqueMinimo: Number(form.estoqueMinimo)
    }

    onSave(produto)
    onClose()
  }

  function campo(titulo: string, propriedade: keyof typeof form, placeholder = '', tipo = 'text') {
    return (
      <label className={styles.campo} key={propriedade}>
        {titulo}

        <input
          type={tipo}
          value={form[propriedade]}
          placeholder={placeholder}
          onChange={(e) =>
            alterar(propriedade, tipo === 'number' ? Number(e.target.value) : e.target.value)
          }
          min={tipo === 'number' ? 0 : undefined}
        />
      </label>
    )
  }

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <div>
            <h2>{produtoEdicao ? 'Editar produto' : 'Cadastrar produto'}</h2>
            <p>
              Etapa {etapa + 1} de {etapas.length} — {etapas[etapa]}
            </p>
          </div>

          <button type="button" onClick={onClose}>
            ×
          </button>
        </header>

        <div className={styles.progresso}>
          <div
            style={{
              width: `${((etapa + 1) / etapas.length) * 100}%`
            }}
          />
        </div>

        <div className={styles.etapas}>
          {etapas.map((nome, index) => (
            <div key={nome} className={index === etapa ? styles.ativa : ''}>
              <span>{index + 1}</span>
              <small>{nome}</small>
            </div>
          ))}
        </div>

        <main className={styles.conteudo}>
          {etapa === 0 && (
            <>
              <h3>Identificação do produto</h3>
              {campo('EAN/GTIN', 'gtin', 'Código de barras')}
              {campo('Descrição do produto *', 'descricao', 'Nome do produto')}
              {campo('NCM', 'ncm', 'Ex.: 10063021')}
            </>
          )}

          {etapa === 1 && (
            <>
              <h3>Fornecedor e fabricante</h3>

              <label className={styles.campo}>
                Fornecedor *
                <select
                  value={form.fornecedor}
                  onChange={(e) => alterar('fornecedor', e.target.value)}
                >
                  <option value="">Selecione</option>
                  {fornecedores.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>

              {campo('Fabricante', 'fabricante', 'Nome do fabricante')}
            </>
          )}

          {etapa === 2 && (
            <>
              <h3>Estoque</h3>

              <label className={styles.campo}>
                Unidade de medida
                <select value={form.unidade} onChange={(e) => alterar('unidade', e.target.value)}>
                  {['UN', 'KG', 'G', 'L', 'ML', 'CX', 'PCT'].map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </label>

              {campo('Quantidade inicial', 'estoque', '0', 'number')}
              {campo('Estoque mínimo', 'estoqueMinimo', '0', 'number')}

              <p className={styles.observacao}>
                O estoque inicial será tratado como uma entrada de mercadoria. Para controle de
                validade, utilize os lotes.
              </p>
            </>
          )}

          {etapa === 3 && (
            <>
              <h3>Características</h3>

              {campo('Marca', 'marca', 'Marca do produto')}

              <label className={styles.campo}>
                Categoria
                <select
                  value={form.categoria}
                  onChange={(e) => alterar('categoria', e.target.value)}
                >
                  <option value="">Selecione</option>
                  {['Alimentos', 'Bebidas', 'Higiene', 'Limpeza', 'Laticínios', 'Outros'].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
              </label>

              {campo('Peso ou conteúdo', 'peso', 'Ex.: 5 kg')}
            </>
          )}

          {etapa === 4 && (
            <>
              <h3>Informações fiscais</h3>

              <label className={styles.campo}>
                Origem da mercadoria
                <select value={form.origem} onChange={(e) => alterar('origem', e.target.value)}>
                  <option value="0">0 - Nacional</option>
                  <option value="1">1 - Estrangeira, importação direta</option>
                  <option value="2">2 - Estrangeira, mercado interno</option>
                </select>
              </label>

              <label className={styles.campo}>
                Regime tributário
                <select
                  value={form.regimeTributario}
                  onChange={(e) => alterar('regimeTributario', e.target.value)}
                >
                  <option value="">Selecione</option>
                  <option value="simples">Simples Nacional</option>
                  <option value="normal">Regime normal</option>
                </select>
              </label>

              {campo('CST/CSOSN', 'cstCsosn', 'Código tributário')}
              {campo('Alíquota ICMS (%)', 'aliquotaIcms', '0,00', 'number')}

              <p className={styles.observacao}>
                Os dados fiscais devem ser configurados de acordo com o enquadramento tributário e a
                orientação contábil.
              </p>
            </>
          )}

          {etapa === 5 && (
            <>
              <h3>Classificação</h3>

              <label className={styles.campo}>
                Classificação do produto
                <select
                  value={form.classificacao}
                  onChange={(e) => alterar('classificacao', e.target.value)}
                >
                  <option value="">Selecione</option>
                  <option value="revenda">Mercadoria para revenda</option>
                  <option value="consumo">Material de consumo</option>
                </select>
              </label>

              <div className={styles.resumo}>
                <h4>Resumo do produto</h4>
                <p>
                  <strong>Descrição:</strong> {form.descricao}
                </p>
                <p>
                  <strong>EAN/GTIN:</strong> {form.gtin || 'Não informado'}
                </p>
                <p>
                  <strong>NCM:</strong> {form.ncm || 'Não informado'}
                </p>
                <p>
                  <strong>Fornecedor:</strong> {form.fornecedor}
                </p>
                <p>
                  <strong>Categoria:</strong> {form.categoria || 'Não informada'}
                </p>
                <p>
                  <strong>Unidade:</strong> {form.unidade}
                </p>
                <p>
                  <strong>Estoque inicial:</strong> {form.estoque}
                </p>
              </div>
            </>
          )}
        </main>

        <footer className={styles.footer}>
          <button type="button" className={styles.cancelar} onClick={onClose}>
            Cancelar
          </button>

          {etapa > 0 && (
            <button type="button" className={styles.voltar} onClick={voltar}>
              Voltar
            </button>
          )}

          {etapa < etapas.length - 1 ? (
            <button type="button" className={styles.avancar} onClick={avancar}>
              Avançar
            </button>
          ) : (
            <button type="button" className={styles.avancar} onClick={salvar}>
              {produtoEdicao ? 'Salvar alterações' : 'Cadastrar produto'}
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}
