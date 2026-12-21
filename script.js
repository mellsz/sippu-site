const items=[{name:'Cloud Latte',desc:'Espresso e leite cremoso servidos com gelo.',img:'latte.png',type:'bebidas'},{name:'Pink Berry',desc:'Leite gelado com morangos e pedacinhos da fruta.',img:'morango.png',type:'bebidas'},{name:'Dark Sip',desc:'Espresso intenso, água e gelo.',img:'americano.png',type:'bebidas'},{name:'Matcha Mood',desc:'Matcha vibrante com leite cremoso.',img:'verde.png',type:'bebidas'},{name:'Caramel Crush',desc:'Espresso, leite e uma calda de caramelo.',img:'caramelo.png',type:'bebidas'},{name:'Choco Chunk',desc:'Cookie dourado com pedaços generosos de chocolate derretido.',img:'cookie-classico.png',type:'cookies'},{name:'Brownie Bliss',desc:'Cookie intenso de chocolate com interior macio.',img:'cookie-chocolate.png',type:'cookies'},{name:'White Crush',desc:'Cookie com chocolate branco e macadâmias.',img:'cookie-branco.png',type:'cookies'},{name:'Velvet Kiss',desc:'Cookie red velvet com pedaços de chocolate branco.',img:'cookie-vermelho.png',type:'cookies'},{name:'Matcha Bloom',desc:'Cookie de matcha com pedaços generosos de chocolate branco.',img:'cookie-matcha-mood.png',type:'cookies'},{name:'Berry Crush',desc:'Cookie de morango com chocolate branco e pedacinhos de morango.',img:'cookie-berry-crush.png',type:'cookies'},{name:'Caramel Melt',desc:'Cookie dourado com recheio de caramelo salgado e gotas de chocolate ao leite.',img:'cookie-caramel-melt.png',type:'cookies'}];
const products = document.querySelector('#products');
const buttons = [...document.querySelectorAll('[data-filter]')];
function show(filter) {
  buttons.forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  products.innerHTML = items.filter(item => filter === 'todos' || item.type === filter).map(item => `
    <article class="product" data-name="${item.name}" data-type="${item.type}">
      <div class="product-image"><img src="assets/${item.img}" alt="" loading="lazy"></div>
      <div class="product-info"><h3>${item.name}</h3><p>${item.desc}</p></div>
    </article>`).join('');
}
function openProduct(event, category, name) {
  event.preventDefault();
  show(category);
  const target = [...products.querySelectorAll('.product')].find(card => card.dataset.name === name && card.dataset.type === category);
  if (!target) { document.querySelector('#cardapio').scrollIntoView({behavior:'smooth'}); return; }
  target.classList.add('product-highlight');
  target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'center'});
  window.setTimeout(() => target.classList.remove('product-highlight'), 2400);
}
buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.filter)));
document.querySelector('#cookie-link').addEventListener('click', () => show('cookies'));
document.querySelectorAll('.favorite-card').forEach(card => card.addEventListener('click', event => openProduct(event, card.dataset.category, card.dataset.product)));
document.querySelector('#favorites-link').addEventListener('click', () => show('todos'));
document.querySelectorAll('.bestsellers-link').forEach(link => link.addEventListener('click', event => openProduct(event, 'cookies', link.dataset.product)));
show('bebidas');
