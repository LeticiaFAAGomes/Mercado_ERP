import { useMemo, useState } from 'react'
import Cards from '../../components/cards/Cards'
import Tabela from '../../components/tabela/Tabela'
import AdminTemplate from '../../templates/adminTemplate/AdminTemplate'
import Toolbar from '../../components/toolbar/Toolbar'
import ModalProduto, { Produto } from '../../components/modalProduto/ModalProduto'
import ModalAtualizarEstoque from '../../components/modalAtualizarEstoque/ModalAtualizarEstoque'
import ModalRegistrarPerda from '../../components/modalRegistrarPerda/ModalRegistrarPerda'
import styles from './Estoque.module.scss'

type TipoModal = 'cadastro' | 'atualizar' | 'perda' | null

export default function Estoque() {
  const [produtos, setProdutos] = useState<Produto[]>([
    {
      id: 1,
      codigo: 'PROD001',
      gtin: '7890000000010',
      descricao: 'Arroz Branco 5kg',
      ncm: '10063021',
      fornecedor: 'Fornecedor A',
      fabricante: 'Fabricante A',
      unidade: 'UN',
      estoque: 20,
      estoqueMinimo: 10,
      marca: 'Marca A',
      categoria: 'Alimentos',
      peso: '5kg',
      origem: '0',
      regimeTributario: '',
      cstCsosn: '',
      aliquotaIcms: '',
      classificacao: 'revenda'
    },
    {
      id: 2,
      codigo: 'PROD002',
      gtin: '7890000000020',
      descricao: 'Feijão Carioca 1kg',
      ncm: '07133319',
      fornecedor: 'Fornecedor B',
      fabricante: 'Fabricante B',
      unidade: 'UN',
      estoque: 4,
      estoqueMinimo: 10,
      marca: 'Marca B',
      categoria: 'Alimentos',
      peso: '1kg',
      origem: '0',
      regimeTributario: '',
      cstCsosn: '',
      aliquotaIcms: '',
      classificacao: 'revenda'
    }
  ])

  const [modalAberto, setModalAberto] = useState<TipoModal>(null)
  const [termoBusca, setTermoBusca] = useState('')
  const [filtros, setFiltros] = useState<Record<string, string>>({})

  const produtosFiltrados = useMemo(() => {
    return produtos.filter((produto) => {
      const termo = termoBusca.toLowerCase()

      const correspondeBusca =
        produto.descricao.toLowerCase().includes(termo) ||
        produto.codigo.toLowerCase().includes(termo) ||
        produto.gtin.includes(termo)

      const correspondeCategoria = !filtros.Categoria || produto.categoria === filtros.Categoria

      const correspondeMarca = !filtros.Marca || produto.marca === filtros.Marca

      const correspondeSituacao =
        !filtros.Situação ||
        (filtros.Situação === 'Estoque baixo'
          ? produto.estoque <= produto.estoqueMinimo
          : produto.estoque > produto.estoqueMinimo)

      return correspondeBusca && correspondeCategoria && correspondeMarca && correspondeSituacao
    })
  }, [produtos, termoBusca, filtros])

  const estoqueBaixo = produtos.filter((p) => p.estoque <= p.estoqueMinimo).length

  const cards = [
    {
      titulo: 'Produtos cadastrados',
      info: String(produtos.length),
      tipo: 'principal' as const
    },
    {
      titulo: 'Unidades em estoque',
      info: String(produtos.reduce((total, p) => total + p.estoque, 0)),
      tipo: 'principal' as const
    },
    {
      titulo: 'Estoque baixo',
      info: String(estoqueBaixo),
      tipo: 'principal' as const
    },
    {
      titulo: 'Categorias',
      info: String(new Set(produtos.map((p) => p.categoria)).size),
      tipo: 'principal' as const
    }
  ]

  const headers = [
    'Código',
    'Produto',
    'Categoria',
    'Marca',
    'Quantidade',
    'Mínimo',
    'Unidade',
    'Situação'
  ]

  const dados = produtosFiltrados.map((p) => [
    p.codigo,
    p.descricao,
    p.categoria,
    p.marca,
    String(p.estoque),
    String(p.estoqueMinimo),
    p.unidade,
    p.estoque <= p.estoqueMinimo ? 'Estoque baixo' : 'Normal'
  ])

  function salvarProduto(produto: Produto) {
    setProdutos((anterior) => {
      const existe = anterior.some((p) => p.id === produto.id)

      if (existe) {
        return anterior.map((p) => (p.id === produto.id ? produto : p))
      }

      return [...anterior, produto]
    })
  }

  function atualizarEstoque(id: number, quantidade: number, tipo: string) {
    setProdutos((anterior) =>
      anterior.map((p) => {
        if (p.id !== id) return p

        return {
          ...p,
          estoque: tipo === 'entrada' ? p.estoque + quantidade : quantidade
        }
      })
    )
  }

  function registrarPerda(id: number, quantidade: number, motivo: string) {
    console.log('Perda registrada:', { id, quantidade, motivo })

    setProdutos((anterior) =>
      anterior.map((p) => (p.id === id ? { ...p, estoque: p.estoque - quantidade } : p))
    )
  }

  return (
    <AdminTemplate>
      <div className={styles.estoque}>
        <div className={styles.estoqueHeader}>
          <div>
            <h1>Estoque</h1>
            <p>Gerencie os produtos e acompanhe as movimentações.</p>
          </div>
        </div>

        <Cards cards={cards} />

        <Toolbar
          busca={{
            placeholder: 'Pesquisar produto ou código',
            valor: termoBusca,
            onChange: setTermoBusca
          }}
          selects={[
            {
              label: 'Categoria',
              valores: [...new Set(produtos.map((p) => p.categoria).filter(Boolean))]
            },
            {
              label: 'Marca',
              valores: [...new Set(produtos.map((p) => p.marca).filter(Boolean))]
            },
            {
              label: 'Situação',
              valores: ['Normal', 'Estoque baixo']
            }
          ]}
          valoresFiltros={filtros}
          onFiltroChange={(label, valor) =>
            setFiltros((anterior) => ({
              ...anterior,
              [label]: valor
            }))
          }
          botoes={[
            {
              info: 'Cadastrar',
              classe: 'azul',
              onClick: () => setModalAberto('cadastro')
            },
            {
              info: 'Atualizar',
              classe: 'verde',
              onClick: () => setModalAberto('atualizar')
            },
            {
              info: 'Registrar Perda',
              classe: 'vermelho',
              onClick: () => setModalAberto('perda')
            }
          ]}
        />

        <section className={styles.estoqueContainer}>
          <div className={styles.tabelaHeader}>
            <h2>Produtos em estoque</h2>
            <span>{produtosFiltrados.length} produtos</span>
          </div>

          {produtosFiltrados.length > 0 ? (
            <Tabela headers={headers} dados={dados} />
          ) : (
            <div className={styles.semEstoque}>Nenhum produto encontrado.</div>
          )}
        </section>

        {modalAberto === 'cadastro' && (
          <ModalProduto onClose={() => setModalAberto(null)} onSave={salvarProduto} />
        )}

        {modalAberto === 'atualizar' && (
          <ModalAtualizarEstoque
            produtos={produtos}
            onClose={() => setModalAberto(null)}
            onSave={atualizarEstoque}
          />
        )}

        {modalAberto === 'perda' && (
          <ModalRegistrarPerda
            produtos={produtos}
            onClose={() => setModalAberto(null)}
            onSave={registrarPerda}
          />
        )}
      </div>
    </AdminTemplate>
  )
}
