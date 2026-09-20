import { useState } from 'react'
import Cards from '../../components/cards/Cards'
import Tabela from '../../components/tabela/Tabela'
import AdminTemplate from '../../templates/adminTemplate/AdminTemplate'
import styles from './Estoque.module.scss'
import Toolbar from '../../components/toolbar/Toolbar'

interface cards {
  titulo: string
  info: string
  tipo: 'principal' | 'secundario'
}

export default function Estoque() {
  const cards: cards[] = [
    { titulo: 'Quantidade Total', info: '4 ', tipo: 'principal' },
    { titulo: 'Produtos Ativos', info: '2 ', tipo: 'principal' },
    { titulo: 'Categorias', info: '7 ', tipo: 'principal' },
    { titulo: 'Perdas', info: '0', tipo: 'principal' }
  ]
  const [estoque, setEstoque] = useState(true)
  const tabelaHeaders = ['ID', 'Data', 'Cliente', 'Itens', 'Valor']
  const tabelaDados = [
    [1, '10/10/2025 10:10', 'Não identificado', 10, 'R$ 100,00'],
    [2, '10/10/2025 10:10', 'Maria', 5, 'R$ 50,00']
  ]

  return (
    <AdminTemplate>
      <div className={styles.estoque}>
        <h1>Estoque</h1>
        <Cards cards={cards} />
        <Toolbar
          busca={{ placeholder: 'Pesquisar Produto' }}
          selects={[
            { label: 'Categoria', valores: ['A', 'B', 'C'] },
            { label: 'Marca', valores: ['X', 'Y', 'Z'] }
          ]}
          botoes={[
            { info: 'Cadastrar', classe: 'azul' },
            { info: 'Atualizar', classe: 'verde' },
            { info: 'Registrar Perda', classe: 'vermelho' }
          ]}
        />

        <div className={styles.estoqueContainer}>
          <h2>Produtos</h2>
          {estoque ? (
            <Tabela headers={tabelaHeaders} dados={tabelaDados} />
          ) : (
            <div className={styles.semEstoque}>
              <span>Sem Estoque.</span>
            </div>
          )}
        </div>
      </div>
    </AdminTemplate>
  )
}
