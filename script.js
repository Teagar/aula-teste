const titulo = document.querySelector('h1');
const avisos = document.querySelectorAll('.aviso');
const campo = document.querySelector('#campo-nome');
const lista = document.querySelector('#lista');


titulo.textContent = 'Cantina da Coude: aberta';
console.log(avisos.length);
avisos[0].textContent = "Cardápio de hoje:"
avisos[1].classList.add('destaque');
console.log(campo.value);
campo.value = 'Thiago';

console.log(document.querySelector('#carrinho'));


const cantina =  [
  { nome: "Coxinha",          preco: 6, categoria: "salgado" },
  { nome: "Pão de queijo",    preco: 4, categoria: "salgado" },
  { nome: "Suco",             preco: 7, categoria: "bebida" },
  { nome: "Brigadeiro",       preco: 3, categoria: "doce" },
  { nome: "Pastel",           preco: 9, categoria: "salgado" },
];


// Criar -> Preencher -> Adicionar na página


lista.textContent = '';

cantina.forEach((produto) => {
  const li = document.createElement('li');
  li.textContent = `${produto.nome} - R$ ${produto.preco}`;

  if (produto.preco <= 5) {
    li.classList.add('destaque');
  }
  lista.append(li);
});




