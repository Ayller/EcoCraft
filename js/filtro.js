document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll('.filters input[type="checkbox"]');
    const produtos = document.querySelectorAll('.product-card');
  
    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        const categoriasSelecionadas = Array.from(checkboxes)
          .filter(c => c.checked)
          .map(c => c.value);
  
        produtos.forEach(produto => {
          const categoria = produto.getAttribute('data-categoria');
  
          if (categoriasSelecionadas.length === 0 || categoriasSelecionadas.includes(categoria)) {
            produto.style.display = 'block';
          } else {
            produto.style.display = 'none';
          }
        });
      });
    });
  });
  