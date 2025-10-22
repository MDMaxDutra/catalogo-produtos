import { useState, useEffect } from 'react'
import ProdutoCard from '../../components/ProdutoCard/ProdutoCard'
import ProductForm from '../../components/ProductForm/ProductForm'
import './Home.css'

const Home = () => {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  // Dados mockados para simular uma API
  const produtosMock = [
    {
      id: 1,
      nome: "Smartphone Samsung Galaxy",
      preco: 1299.99,
      descricao: "Smartphone com 128GB de armazenamento, câmera tripla e tela de 6.4 polegadas.",
      imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
      id: 2,
      nome: "Notebook Dell Inspiron",
      preco: 2499.99,
      descricao: "Notebook com processador Intel i5, 8GB RAM e SSD 256GB. Ideal para trabalho e estudos.",
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
      id: 3,
      nome: "Fone de Ouvido Bluetooth",
      preco: 299.99,
      descricao: "Fone de ouvido sem fio com cancelamento de ruído e bateria de 30 horas.",
      imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    }
  ]

  // Simular carregamento de API com useEffect
  useEffect(() => {
    const carregarProdutos = async () => {
      setCarregando(true)
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setProdutos(produtosMock)
      setCarregando(false)
    }

    carregarProdutos()
  }, [])

  const adicionarProduto = (novoProduto) => {
    // Usar imagem padrão se não for fornecida
    const produtoComImagem = {
      ...novoProduto,
      imagem: novoProduto.imagem || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
    }
    
    setProdutos(prev => [produtoComImagem, ...prev])
  }

  if (carregando) {
    return (
      <div className="home">
        <div className="carregando">
          <div className="spinner"></div>
          <p>Carregando produtos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="home">
      <header className="header">
        <h1>Catálogo de Produtos</h1>
        <p>Gerencie e visualize seus produtos</p>
      </header>

      <main className="main-content">
        <ProductForm onAddProduct={adicionarProduto} />
        
        <section className="produtos-section">
          <h2>Produtos Cadastrados ({produtos.length})</h2>
          
          {produtos.length === 0 ? (
            <div className="sem-produtos">
              <p>Nenhum produto cadastrado ainda.</p>
            </div>
          ) : (
            <div className="produtos-grid">
              {produtos.map(produto => (
                <ProdutoCard key={produto.id} produto={produto} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Home