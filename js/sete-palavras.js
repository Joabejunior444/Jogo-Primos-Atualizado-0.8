const bancoOriginal = [
    // As suas originais
    "Calendário", "Pudim", "Espelho", "Labirinto", "Tapete", "Aladim", "Pão de Açúcar",
    "Cachorro", "Girassol", "Diamante", "Bicicleta", "Astronauta", "Vulcão", "Bússola",
    "Travesseiro", "Fantasma", "Microfone", "Telescópio", "Dinossauro", "Oceano", "Coruja",
    "Ampulheta", "Bumerangue", "Canguru", "Xadrez", "Piano", "Dragão", "Sereia", "Gelo",
    "Marte", "Satélite", "Detetive", "Cofre", "Mochila", "Tornado", "Pirâmide", "Zumbi",

    // Tecnologia, Informática e Internet
    "Computador", "Teclado", "Mouse", "Processador", "Placa de Vídeo", "Monitor", "Navegador",
    "Aplicativo", "Celular", "Fones de Ouvido", "Robô", "Drone", "Servidor", "Bateria", "Algoritmo",
    "Internet", "Câmera", "Pendrive", "Impressora", "Inteligência Artificial", "Placa-mãe", 
    "Memória RAM", "Roteador", "Programador", "Código", "API", "Banco de Dados", "Wi-Fi", "SSD",

    // Jogos, E-sports e Lazer
    "Fórmula 1", "Corrida", "Piloto", "Pneu", "Capacete", "Controle", "Videogame", "Futebol", 
    "Basquete", "Estádio", "Troféu", "Medalha", "Skate", "Prancha", "Autódromo", "Atirador",
    "Valorant", "Esports", "Headset", "Campeonato", "Fase", "Chefão", "Avatar", "Ranking",
    "Tabuleiro", "Cartas", "Dados", "Sinuca", "Boliche", "Parque", "Pique-esconde", "Pipa",

    // Carros e Veículos
    "HB20", "Motor", "Volante", "Embreagem", "Acelerador", "Freio", "Caminhão", "Ônibus",
    "Motocicleta", "Trator", "Helicóptero", "Submarino", "Navio", "Lancha", "Trem", "Metrô",
    "Ambulância", "Viatura", "Farol", "Retrovisor", "Rodovia", "Semáforo", "Gasolina",

    // Natureza e Animais
    "Elefante", "Leão", "Tubarão", "Águia", "Pinguim", "Borboleta", "Abelha", "Formiga",
    "Floresta", "Cachoeira", "Montanha", "Deserto", "Tempestade", "Furacão", "Arco-íris", "Raio",
    "Urso", "Macaco", "Tartaruga", "Crocodilo", "Morcego", "Lobo", "Tigre", "Zebra", "Baleia",
    "Cobra", "Sapo", "Coelho", "Cavalo", "Vaca", "Ovelha", "Galinha", "Pato", "Aranha",
    "Gafanhoto", "Polvo", "Caranguejo", "Golfinho", "Folha", "Raiz", "Tronco", "Semente",

    // Comidas, Bebidas e Ingredientes
    "Hamburguer", "Pizza", "Sushi", "Churrasco", "Pipoca", "Sorvete", "Chocolate", "Café",
    "Refrigerante", "Cerveja", "Vinho", "Bolo", "Queijo", "Melancia", "Abacate", "Macarrão",
    "Coxinha", "Brigadeiro", "Taco", "Croissant", "Goiabada", "Pimenta", "Sal", "Açúcar",
    "Farinha", "Ovo", "Manteiga", "Arroz", "Feijão", "Bife", "Batata", "Cenoura", "Cebola",
    "Alho", "Tomate", "Alface", "Morango", "Uva", "Banana", "Laranja", "Limão", "Maçã",

    // Casa e Objetos do Dia a Dia
    "Geladeira", "Sofá", "Televisão", "Cama", "Guarda-roupa", "Panela", "Relógio", "Lâmpada",
    "Tesoura", "Caneta", "Caderno", "Chave", "Carteira", "Óculos", "Guarda-chuva", "Martelo",
    "Ventilador", "Vassoura", "Escova", "Sabonete", "Toalha", "Liquidificador", "Micro-ondas",
    "Forno", "Pia", "Torneira", "Chuveiro", "Vaso", "Quadro", "Porta-retrato", "Tapete",
    "Cortina", "Travesseiro", "Cobertor", "Gaveta", "Cabide", "Prego", "Parafuso", "Alicate",

    // Profissões e Pessoas
    "Médico", "Professor", "Advogado", "Bombeiro", "Policial", "Cozinheiro", "Mecânico",
    "Engenheiro", "Arquiteto", "Dentista", "Astrônomo", "Cientista", "Pintor", "Músico",
    "Ator", "Diretor", "Rei", "Rainha", "Pirata", "Ninja", "Samurai", "Desenvolvedor",
    "Juiz", "Jornalista", "Fotógrafo", "Motorista", "Piloto", "Marinheiro", "Fazendeiro",
    "Padeiro", "Barbeiro", "Veterinário", "Carteiro", "Detetive", "Escritor", "Cantor",

    // Roupas e Acessórios
    "Camiseta", "Calça", "Bermuda", "Vestido", "Saia", "Casaco", "Jaqueta", "Meia", "Tênis",
    "Sapato", "Bota", "Sandália", "Chapéu", "Boné", "Cachecol", "Luva", "Cinto", "Gravata",
    "Colar", "Anel", "Brinco", "Pulseira", "Relógio", "Mochila", "Bolsa", "Mala",

    // Sentimentos, Conceitos e Emoções
    "Amor", "Alegria", "Tristeza", "Raiva", "Medo", "Surpresa", "Coragem", "Esperança",
    "Saudade", "Paz", "Liberdade", "Sorte", "Azar", "Verdade", "Mentira", "Sonho", "Pesadelo",
    "Tempo", "Espaço", "Força", "Velocidade", "Luz", "Sombra", "Energia", "Música", "Silêncio",

    // Datas, Eventos e Artes
    "Carnaval", "Festa", "Música", "Dança", "Teatro", "Cinema", "Poesia", "Pintura",
    "Escultura", "Fotografia", "Show", "Festival", "Feriado", "Natal", "Aniversário",
    "Casamento", "Palco", "Cortina", "Ingresso", "Banda", "Orquestra", "Instrumento",

    // Lugares, Países e Monumentos
    "Praia", "Shopping", "Hospital", "Aeroporto", "Supermercado", "Escola",
    "Biblioteca", "Museu", "Estação", "Cristo Redentor", "Torre Eiffel", "Estátua da Liberdade",
    "Coliseu", "Muralha da China", "Parque de Diversões", "Circo", "Rodoviária", "Brasil",
    "Fazenda", "Sítio", "Caverna", "Ilha", "Continente", "Planeta", "Universo", "Galáxia",

    // Fantasia, Cultura Pop e Mistério
    "Super-herói", "Vampiro", "Lobisomem", "Bruxa", "Fada", "Castelo", "Varinha", "Feitiço",
    "Alienígena", "Nave Espacial", "Mutante", "Espada", "Escudo", "Coroa", "Tesouro", "Mapa",
    "Máquina do Tempo", "Dimensão", "Portal", "Unicórnio", "Minotauro", "Gigante", "Monstro",
    "Zumbi", "Fantasma", "Anjo", "Demônio", "Deus", "Magia", "Maldição", "Poção", "Oráculo"
];

let palavrasDisponiveis = []; 
let rodadaAtual = 1;

let jogo = {
    timeA: { nome: "Time A", pontos: 0 },
    timeB: { nome: "Time B", pontos: 0 },
    palavraAtualIndex: null
};

// ================= NAVEGAÇÃO =================
function mostrarTela(idTelaAlvo) {
    document.querySelectorAll('.tela').forEach(tela => tela.classList.remove('ativa'));
    const tela = document.getElementById(idTelaAlvo);
    if (tela) tela.classList.add('ativa');
}

function irParaSetup() { mostrarTela('tela-setup'); }
function abrirRegras() { mostrarTela('tela-regras'); }
function voltarParaAbertura() { mostrarTela('tela-abertura'); }

// ================= LÓGICA DO JOGO =================
function iniciarPartida() {
    const inputA = document.getElementById('input-timeA').value;
    const inputB = document.getElementById('input-timeB').value;

    jogo.timeA.nome = inputA.trim() !== "" ? inputA : "Dupla Azul";
    jogo.timeB.nome = inputB.trim() !== "" ? inputB : "Dupla Laranja";

    document.getElementById('nome-timeA').innerText = jogo.timeA.nome;
    document.getElementById('nome-timeB').innerText = jogo.timeB.nome;

    jogo.timeA.pontos = 0;
    jogo.timeB.pontos = 0;
    rodadaAtual = 1;
    atualizarPlacarHTML();

    document.getElementById('btn-avancar').innerText = "Ir para Rodada 2";
    let btnMaisRodada = document.getElementById('btn-mais-rodada');
    if(btnMaisRodada) btnMaisRodada.style.display = "none";

    if (palavrasDisponiveis.length < 1) {
        palavrasDisponiveis = [...bancoOriginal];
    }

    gerarNovaRodada();
    mostrarTela('tela-jogo');
}

function gerarNovaRodada() {
    const lista = document.getElementById('lista-palavras');
    lista.innerHTML = ''; 
    fecharVotacao();

    document.getElementById('texto-rodada').innerText = `Rodada ${rodadaAtual}`;

    if (palavrasDisponiveis.length < 7) {
        palavrasDisponiveis = [...bancoOriginal];
    }

    palavrasDisponiveis.sort(() => 0.5 - Math.random());
    let palavrasDaRodada = palavrasDisponiveis.splice(0, 7);

    palavrasDaRodada.forEach((palavra, index) => {
        let div = document.createElement('div');
        div.className = 'palavra-item';
        div.innerText = palavra;
        div.id = `palavra-${index}`;
        div.onclick = () => abrirVotacao(palavra, index);
        lista.appendChild(div);
    });
}

function avancarJogo() {
    if (rodadaAtual === 1) {
        rodadaAtual = 2;
        document.getElementById('btn-avancar').innerText = "Finalizar Jogo e Ver Vencedor";
        document.getElementById('btn-mais-rodada').style.display = "block";
        gerarNovaRodada();
    } else {
        mostrarVencedor();
    }
}

function adicionarRodada() {
    rodadaAtual++;
    gerarNovaRodada();
}

// ================= SISTEMA DE VOTAÇÃO E TROCA =================
function abrirVotacao(palavra, index) {
    jogo.palavraAtualIndex = index;
    document.getElementById('palavra-alvo').innerText = palavra;
    document.getElementById('painel-votacao').classList.remove('escondido');
}

function fecharVotacao() {
    jogo.palavraAtualIndex = null;
    document.getElementById('painel-votacao').classList.add('escondido');
}

function registrarPonto(quemAcertou) {
    if (jogo.palavraAtualIndex === null) return;
    let elementoPalavra = document.getElementById(`palavra-${jogo.palavraAtualIndex}`);

    if (quemAcertou === 'A') {
        jogo.timeA.pontos++;
        elementoPalavra.classList.add('acerto-a');
    } else if (quemAcertou === 'B') {
        jogo.timeB.pontos++;
        elementoPalavra.classList.add('acerto-b');
    } else if (quemAcertou === 'NENHUM') {
        elementoPalavra.classList.add('pulou');
    }

    atualizarPlacarHTML();
    fecharVotacao();
}

// Função Corrigida: Agora você pode trocar a mesma palavra 1000 vezes se quiser!
function trocarPalavraUnica() {
    if (jogo.palavraAtualIndex === null) return;

    // O SEGREDO ESTÁ AQUI: Salvar o índice antes de fechar o menu
    let indiceSalvo = jogo.palavraAtualIndex;

    if (palavrasDisponiveis.length < 1) {
        palavrasDisponiveis = [...bancoOriginal];
    }

    palavrasDisponiveis.sort(() => 0.5 - Math.random());
    let novaPalavra = palavrasDisponiveis.splice(0, 1)[0];

    let elementoPalavra = document.getElementById(`palavra-${indiceSalvo}`);
    elementoPalavra.innerText = novaPalavra;

    // Agora o botão de clique da palavra nova recebe o índice salvo
    elementoPalavra.onclick = () => abrirVotacao(novaPalavra, indiceSalvo);

    fecharVotacao();
}

function atualizarPlacarHTML() {
    document.getElementById('pontos-timeA').innerText = jogo.timeA.pontos;
    document.getElementById('pontos-timeB').innerText = jogo.timeB.pontos;
}

// ================= TELA FINAL E REINÍCIO =================
function mostrarVencedor() {
    let textoVencedor = document.getElementById('texto-vencedor');
    
    // As cores agora estão travadas em hexadecimal para evitar bugs
    if (jogo.timeA.pontos > jogo.timeB.pontos) {
        textoVencedor.innerText = `🏆 ${jogo.timeA.nome} Venceu!`;
        textoVencedor.style.background = `linear-gradient(45deg, #fff, #58a6ff)`;
    } else if (jogo.timeB.pontos > jogo.timeA.pontos) {
        textoVencedor.innerText = `🏆 ${jogo.timeB.nome} Venceu!`;
        textoVencedor.style.background = `linear-gradient(45deg, #fff, #ff7b72)`;
    } else {
        textoVencedor.innerText = "⚖️ Deu Empate!";
        textoVencedor.style.background = `linear-gradient(45deg, #58a6ff, #ff7b72)`;
    }

    textoVencedor.style.webkitBackgroundClip = "text";
    textoVencedor.style.webkitTextFillColor = "transparent";

    document.getElementById('placar-final-A').innerText = jogo.timeA.pontos;
    document.getElementById('placar-final-A').style.color = "#58a6ff";
    
    document.getElementById('placar-final-B').innerText = jogo.timeB.pontos;
    document.getElementById('placar-final-B').style.color = "#ff7b72";

    mostrarTela('tela-vencedor');
}

function reiniciarTudo() {
    mostrarTela('tela-abertura');
}