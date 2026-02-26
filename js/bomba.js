// ==========================================
// BOMBA.JS - LÓGICA DO JOGO
// ==========================================

let tempoRestante;
let timerJogo;
let jogadorAtualIndex = 0;
let categoriaAtual = "Conhecimento Geral";
const listaCategorias = ["Conhecimento Geral", "Alimentos", "Objetos", "Marcas", "Profissões"];

// 1. INICIALIZAÇÃO
window.addEventListener('load', () => {
    // Garante que existam jogadores padrão se o array estiver vazio
    if (!window.playerNames || window.playerNames.length < 2) {
        window.playerNames = ["Jogador 1", "Jogador 2"];
    }
    updateBombaDisplay();
});

// 2. GERENCIAMENTO DE JOGADORES (MÍN 2 | MÁX 6)
function openNames() {
    verificarModalNomes();
    renderNamesBomba();
    document.getElementById('modal-names').style.display = 'flex';
}

function verificarModalNomes() {
    let modal = document.getElementById('modal-names');
    if (!modal) {
        const html = `
            <div id="modal-names" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.95); z-index:40000; justify-content:center; align-items:center; backdrop-filter:blur(20px); font-family:'Orbitron', sans-serif;">
                <div style="background:#000; padding:30px; border-radius:35px; width:85%; max-width:350px; border:1px solid rgba(255,78,0,0.3); text-align:center;">
                    <h2 style="font-size:1.2rem; margin-bottom:10px; color:#fff;">QUEM VAI JOGAR?</h2>
                    <p style="font-size:0.7rem; color:#666; margin-bottom:20px;">MÍNIMO 2 | MÁXIMO 6</p>
                    <div id="names-container" style="display:flex; flex-direction:column; gap:10px; margin-bottom:25px;"></div>
                    <div style="display:flex; gap:10px;">
                        <button onclick="addInputBomba()" id="btn-add" style="flex:1; padding:12px; border-radius:12px; background:rgba(255,255,255,0.1); color:#fff; border:1px solid rgba(255,255,255,0.2); font-family:'Orbitron'; cursor:pointer;">+ ADD</button>
                        <button onclick="saveNamesBomba()" style="flex:2; padding:12px; border-radius:12px; background:#fff; color:#000; border:none; font-family:'Orbitron'; font-weight:900; cursor:pointer;">CONFIRMAR</button>
                    </div>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    }
}

function renderNamesBomba() {
    const container = document.getElementById('names-container');
    container.innerHTML = '';
    window.playerNames.forEach((name) => addInputBomba(name));
}

function addInputBomba(valor = "") {
    const container = document.getElementById('names-container');
    const totalInputs = container.querySelectorAll('input').length;
    
    if (totalInputs >= 6) return;

    const input = document.createElement('input');
    input.type = 'text';
    input.value = valor;
    input.placeholder = `JOGADOR ${totalInputs + 1}`;
    input.className = 'player-input-bomba';
    input.style = "background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); padding:15px; border-radius:15px; color:#fff; font-family:'Orbitron'; text-align:center; outline:none;";
    
    container.appendChild(input);
    if (totalInputs + 1 >= 6) document.getElementById('btn-add').style.opacity = '0.3';
}

function saveNamesBomba() {
    const inputs = document.querySelectorAll('.player-input-bomba');
    const novosNomes = Array.from(inputs).map(i => i.value.trim()).filter(n => n !== "");

    if (novosNomes.length < 2) {
        alert("Adicione pelo menos 2 jogadores!");
        return;
    }

    window.playerNames = novosNomes;
    document.getElementById('modal-names').style.display = 'none';
    updateBombaDisplay();
}

function updateBombaDisplay() {
    const pCount = document.getElementById('p-count');
    if (pCount) pCount.innerText = window.playerNames.length;
}

// 3. CATEGORIAS E JOGO
function trocarCategoria() {
    let index = listaCategorias.indexOf(categoriaAtual);
    index = (index + 1) % listaCategorias.length;
    categoriaAtual = listaCategorias[index];
    document.querySelector('.config-card:nth-child(2) .val').innerText = categoriaAtual;
}

function iniciarJogoBomba() {
    document.getElementById('game-screen').style.display = 'flex';
    document.getElementById('game-category').innerText = categoriaAtual.toUpperCase();
    
    jogadorAtualIndex = Math.floor(Math.random() * window.playerNames.length);
    document.getElementById('current-player').innerText = window.playerNames[jogadorAtualIndex];

    tempoRestante = Math.floor(Math.random() * 30) + 15;
    rodarCronometro();
}

function rodarCronometro() {
    timerJogo = setInterval(() => {
        tempoRestante--;
        if (tempoRestante <= 0) explodirBomba();
    }, 1000);
}

function passarBomba() {
    jogadorAtualIndex = (jogadorAtualIndex + 1) % window.playerNames.length;
    document.getElementById('current-player').innerText = window.playerNames[jogadorAtualIndex];
    if (navigator.vibrate) navigator.vibrate(50);
}

function explodirBomba() {
    clearInterval(timerJogo);
    document.getElementById('bomb-visual').innerText = "💥";
    if (navigator.vibrate) navigator.vibrate([500, 100, 500]);
    
    setTimeout(() => {
        alert("BOOM! EXPLODIU COM: " + window.playerNames[jogadorAtualIndex]);
        location.reload();
    }, 500);
}