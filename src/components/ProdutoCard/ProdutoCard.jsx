import './ProdutoCard.css'

const ProdutoCard = ({ produto }) => {
  return (
    <div className="produto-card">
      <div className="produto-imagem">
        <img src={produto.imagem} alt={produto.nome} />
      </div>
      <div className="produto-info">
        <h3 className="produto-nome">{produto.nome}</h3>
        <p className="produto-descricao">{produto.descricao}</p>
        <div className="produto-preco">
          R$ {produto.preco.toFixed(2)}
        </div>
      </div>
    </div>
  )
}

export default ProdutoCard