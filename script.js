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

cantina
  .filter((produto) => produto.categoria == 'salgado')
  .forEach((produto) => {
  const li = document.createElement('li');
  li.textContent = `${produto.nome} - R$ ${produto.preco}`;

  if (produto.preco <= 5) {
    li.classList.add('destaque');
  }
  lista.append(li);
});

const livros = [
  { titulo: "Dom Casmurro",      autor: "Machado de Assis",     ano: 1899 },
  { titulo: "O Cortiço",         autor: "Aluísio Azevedo",      ano: 1890 },
  { titulo: "Capitães da Areia", autor: "Jorge Amado",          ano: 1937 },
  { titulo: "O Alquimista",      autor: "Paulo Coelho",         ano: 1988 },
  { titulo: "Torto Arado",       autor: "Itamar Vieira Junior", ano: 2019 },
];


// 1- Na lista #livros, crie um <li> para cada livro: "Dom casmurro (1899)".
// 2- Os livros depois de 1950 ficam com a classe destaque.\
// 3- No #contagem, mostre "5 livros, 2 depois de 1950" (filter e length)
// 4- No #titulo-livros, mostre: "Destaque: " + o titulo do Jorge Amado (find)

