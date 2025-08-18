// orders.js

function carregarCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const ordersList = document.getElementById('orders-list');
    const totalItemsSpan = document.getElementById('total-items');
    const totalPriceSpan = document.getElementById('total-price');
  
    ordersList.innerHTML = '';
  
    let totalItens = 0;
    let totalPreco = 0;
  
    carrinho.forEach((item, index) => {
      totalItens += item.quantidade;
      totalPreco += item.preco * item.quantidade;
  
      const article = document.createElement('article');
      article.className = 'order-item';
  
      article.innerHTML = `
        <img src="${item.imagem}" alt="${item.nome}" />
        <div class="order-details">
          <h3>${item.nome}</h3>
          <label for="qty${index}">Quantidade:</label>
          <input type="number" id="qty${index}" min="1" value="${item.quantidade}" />
          <p>Preço unitário: R$ ${item.preco.toFixed(2)}</p>
          <button class="btn-remove">Remover</button>
        </div>
      `;
  
      ordersList.appendChild(article);
  
      // Atualizar quantidade ao mudar input
      const inputQty = article.querySelector('input[type="number"]');
      inputQty.addEventListener('change', (e) => {
        let novaQtd = parseInt(e.target.value);
        if (isNaN(novaQtd) || novaQtd < 1) {
          novaQtd = 1;
          e.target.value = 1;
        }
        carrinho[index].quantidade = novaQtd;
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        carregarCarrinho();
      });
  
      // Remover item
      const btnRemove = article.querySelector('.btn-remove');
      btnRemove.addEventListener('click', () => {
        carrinho.splice(index, 1);
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        carregarCarrinho();
      });
    });
  
    totalItemsSpan.textContent = totalItens;
    totalPriceSpan.textContent = totalPreco.toFixed(2);
  }
  
  document.addEventListener('DOMContentLoaded', () => {
    carregarCarrinho();
  
    const btnFinalizar = document.getElementById('finalizar-compra');
    btnFinalizar.addEventListener('click', () => {
      alert('Compra finalizada! Obrigado pela preferência.');
      localStorage.removeItem('carrinho');
      carregarCarrinho();
    });
  });
  