import { useState } from 'react'
import './ProductForm.css'

const ProductForm = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    nome: '',
    preco: '',
    descricao: '',
    imagem: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.nome || !formData.preco || !formData.descricao) {
      alert('Por favor, preencha todos os campos obrigatórios!')
      return
    }

    const novoProduto = {
      ...formData,
      preco: parseFloat(formData.preco),
      id: Date.now() // ID único simples
    }

    onAddProduct(novoProduto)
    
    // Limpar formulário
    setFormData({
      nome: '',
      preco: '',
      descricao: '',
      imagem: ''
    })
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3>Adicionar Novo Produto</h3>
      
      <div className="form-group">
        <label htmlFor="nome">Nome do Produto *</label>
        <input
          type="text"
          id="nome"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="preco">Preço (R$) *</label>
        <input
          type="number"
          id="preco"
          name="preco"
          step="0.01"
          min="0"
          value={formData.preco}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="descricao">Descrição *</label>
        <textarea
          id="descricao"
          name="descricao"
          value={formData.descricao}
          onChange={handleChange}
          rows="3"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="imagem">URL da Imagem</label>
        <input
          type="url"
          id="imagem"
          name="imagem"
          value={formData.imagem}
          onChange={handleChange}
          placeholder="https://exemplo.com/imagem.jpg"
        />
      </div>

      <button type="submit" className="submit-btn">
        Adicionar Produto
      </button>
    </form>
  )
}

export default ProductForm