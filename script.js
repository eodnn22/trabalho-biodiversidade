const listaEspecies = document.getElementById('listaEspecies');
const barraPesquisa = document.getElementById('barraPesquisa');
const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');
const pontuacaoElemento = document.getElementById('pontuacao');

// Dados das espécies
const especies = [
  { id: 1, nome: 'Tartaruga Marinha', status: 'Em perigo', habitat: 'Oceanos Tropicais', imagem: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Chelonia_mydas_is_going_for_the_air_edit.jpg' },
  { id: 2, nome: 'Coral', status: 'Vulnerável', habitat: 'Recifes de Coral', imagem: 'https://static.wixstatic.com/media/63db52_bc01bb6041374b779d4672d028dba044~mv2.png/v1/fill/w_660,h_480,al_c,lg_1,q_85/63db52_bc01bb6041374b779d4672d028dba044~mv2.png' },
  { id: 3, nome: 'Tubarão-Baleia', status: 'Em perigo', habitat: 'Oceanos Tropicais', imagem: 'https://static.nationalgeographicbrasil.com/files/styles/image_3200/public/nationalgeographic2711493.jpg?w=1600' },
];

function exibirEspecies(especiesFiltradas) {
  listaEspecies.innerHTML = '';
  especiesFiltradas.forEach(especie => {
    const card = document.createElement('div');
    card.classList.add('especieCard');
    card.innerHTML = `
      <img src="${especie.imagem}" alt="${especie.nome}">
      <h3>${especie.nome}</h3>
      <p>Status: ${especie.status}</p>
      <p>Habitat: ${especie.habitat}</p>
    `;
    listaEspecies.appendChild(card);
  });
}

function filtrarEspecies(textoPesquisa) {
  const texto = textoPesquisa.toLowerCase();
  return especies.filter(especie => especie.nome.toLowerCase().includes(texto));
}

barraPesquisa.addEventListener('input', (e) => {
  const textoPesquisa = e.target.value;
  const especiesFiltradas = filtrarEspecies(textoPesquisa);
  exibirEspecies(especiesFiltradas);
});

exibirEspecies(especies);

// ----------------------- JOGO: POLUIÇÃO MARINHA -----------------------
const submarino = {
  x: 50,
  y: canvas.height / 2,
  largura: 30,
  altura: 20,
  velocidade: 3
};

let lixo = [];
let pontuacao = 0;

function criarLixo() {
  const lixoObjeto = {
    x: canvas.width,
    y: Math.random() * (canvas.height - 20),
    largura: 20,
    altura: 20,
    velocidade: 2
  };
  lixo.push(lixoObjeto);
}

function desenharSubmarino() {
  ctx.fillStyle = 'red';
  ctx.fillRect(submarino.x, submarino.y, submarino.largura, submarino.altura);
}

function desenharLixo() {
  ctx.fillStyle = 'green';
  lixo.forEach(item => {
    ctx.fillRect(item.x, item.y, item.largura, item.altura);
  });
}

function atualizarJogo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpa o canvas
  desenharSubmarino();
  desenharLixo();

  // Movimenta o lixo
  lixo.forEach(item => {
    item.x -= item.velocidade;
  });

  // Remover o lixo que saiu da tela
  lixo = lixo.filter(item => item.x > -item.largura);

  // Detectar colisão
  lixo.forEach((item, index) => {
    if (
      submarino.x < item.x + item.largura &&
      submarino.x + submarino.largura > item.x &&
      submarino.y < item.y + item.altura &&
      submarino.y + submarino.altura > item.y
    ) {
      // Colisão detectada!
      lixo.splice(index, 1); // Remove o lixo coletado
      pontuacao++;
      pontuacaoElemento.textContent = pontuacao;
    }
  });

  // Criar novo lixo periodicamente
  if (Math.random() < 0.02) {
    criarLixo();
  }

  requestAnimationFrame(atualizarJogo);
}

// Controlar o submarino com as setas do teclado
window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp') {
    event.preventDefault(); // Impede a rolagem da página
    submarino.y -= submarino.velocidade;
    if (submarino.y < 0) submarino.y = 0;
  } else if (event.key === 'ArrowDown') {
    event.preventDefault(); // Impede a rolagem da página
    submarino.y += submarino.velocidade;
    if (submarino.y > canvas.height - submarino.altura) submarino.y = canvas.height - submarino.altura;
  }
});

atualizarJogo(); // Inicia o jogo