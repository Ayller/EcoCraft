// Pega todos os botões de adicionar (se existirem)
const btnsAdd = document.querySelectorAll('.add-to-cart');

btnsAdd.forEach(btn => {
  btn.addEventListener('click', () => {
    // Pega o card do produto (pai)
    const productCard = btn.closest('.product-card');

    if (!productCard) return;

    // Pega dados do produto
    const id = productCard.getAttribute('data-id');
    const nome = productCard.getAttribute('data-nome');
    const preco = parseFloat(productCard.getAttribute('data-preco'));
    const imagem = productCard.getAttribute('data-imagem');

    // Cria objeto produto
    const produto = { id, nome, preco, imagem, quantidade: 1 };

    // Pega carrinho do localStorage (ou cria vazio)
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    // Verifica se produto já está no carrinho
    const index = carrinho.findIndex(item => item.id === id);

    if (index > -1) {
      // Produto já existe: soma quantidade
      carrinho[index].quantidade += 1;
    } else {
      // Novo produto: adiciona
      carrinho.push(produto);
    }

    // Salva carrinho atualizado
    localStorage.setItem('carrinho', JSON.stringify(carrinho));


  });
});
