// ==========================================
// 1. SISTEMA DE LOADING (TELA INICIAL)
// ==========================================
function simularLoading() {
    let progresso = 0;
    const barra = document.getElementById('progress-bar');
    const status = document.getElementById('status-text');
    const telaLoading = document.getElementById('loading-screen');

    // Se não existir tela de loading nesta página, cancela a função para não dar erro
    if (!telaLoading) return; 

    const mensagens = [
        "CONECTANDO AO SERVIDOR...",
        "CARREGANDO ASSETS...",
        "PREPARANDO MINIGAMES...",
        "PRONTO!"
    ];

    const intervalo = setInterval(() => {
        progresso += Math.random() * 15;
        
        if (progresso > 100) {
            progresso = 100;
            clearInterval(intervalo);
            
            // Esconde a tela de loading
            setTimeout(() => {
                telaLoading.style.opacity = '0';
                setTimeout(() => {
                    telaLoading.style.display = 'none';
                }, 500);
            }, 500);
        }

        barra.style.width = progresso + "%";
        
        // Muda o texto conforme o progresso
        if (progresso < 30) status.innerText = mensagens[0];
        else if (progresso < 60) status.innerText = mensagens[1];
        else if (progresso < 90) status.innerText = mensagens[2];
        else status.innerText = mensagens[3];

    }, 200);
}

// Inicia o loading assim que a página abre
window.onload = simularLoading;


// ==========================================
// 2. SISTEMA GLOBAL - PRIMOS PLUS E MODAIS
// ==========================================

window.planoSelecionado = 'anual'; 

function openPrimosPlus() {
    let modal = document.getElementById('modal-primos-plus');
    if (!modal) {
        const html = `
            <div id="modal-primos-plus" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:30000; justify-content:center; align-items:center; backdrop-filter:blur(10px); font-family:'Orbitron', sans-serif;">
                <div style="background:#121214; padding:20px; border-radius:30px; width:90%; max-width:360px; text-align:center; position:relative; color:white;">
                    
                    <button onclick="document.getElementById('modal-primos-plus').style.display='none'" style="position:absolute; right:15px; top:15px; background:none; border:none; color:#777; font-size:1.2rem; cursor:pointer;">✕</button>

                    <div style="width:80px; height:80px; background:linear-gradient(145deg, #222, #000); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:10px auto; border:2px solid #ffcc00; box-shadow: 0 0 15px rgba(255,204,0,0.2);">
                        <span style="font-size:2.5rem;">👑</span>
                    </div>

                    <h2 style="font-size:1.5rem; margin:10px 0 5px;">PRIMOS <span style="color:#ffcc00;">PLUS</span></h2>
                    <p style="color:#666; font-size:0.6rem; letter-spacing:2px; margin-bottom:20px;">ACESSO TOTAL AOS JOGOS</p>

                    <div style="text-align:left; margin-bottom:20px; padding-left:15px; display:flex; flex-direction:column; gap:10px;">
                        <div style="font-size:0.75rem; display:flex; align-items:center; gap:8px;"><span style="color:#ffcc00;">✔</span> Narrador com Vozes Reais (IA)</div>
                        <div style="font-size:0.75rem; display:flex; align-items:center; gap:8px;"><span style="color:#ffcc00;">✔</span> Modo Chaos (Papéis Exclusivos)</div>
                        <div style="font-size:0.75rem; display:flex; align-items:center; gap:8px;"><span style="color:#ff4444;">🚫</span> Experiência sem anúncios</div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
                        
                        <div id="card-anual" onclick="selecionarPlano('anual')" style="border:2px solid #ffcc00; background:rgba(255,204,0,0.05); padding:12px 18px; border-radius:18px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; position:relative; transition: 0.3s;">
                            <div style="position:absolute; top:-10px; right:10px; background:#ff4444; color:white; font-size:0.55rem; padding:2px 8px; border-radius:10px; font-weight:bold;">POUPE 45%</div>
                            <div style="text-align:left;">
                                <p style="margin:0; font-size:0.8rem; font-weight:bold;">Plano Anual</p>
                                <p style="margin:0; font-size:0.55rem; color:#666;">12 MESES DE ACESSO</p>
                            </div>
                            <div style="text-align:right;">
                                <p style="margin:0; font-size:0.55rem; color:#ff4444; text-decoration:line-through;">R$ 39,90</p>
                                <p style="margin:0; font-size:0.9rem; font-weight:bold;">R$ 3,32 <span style="font-size:0.5rem; color:#666;">/mês</span></p>
                            </div>
                        </div>

                        <div id="card-mensal" onclick="selecionarPlano('mensal')" style="border:1px solid #333; background:#1a1a1c; padding:12px 18px; border-radius:18px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; transition: 0.3s;">
                            <div style="text-align:left;">
                                <p style="margin:0; font-size:0.8rem; font-weight:bold;">Mensal</p>
                                <p style="margin:0; font-size:0.55rem; color:#666;">COBRADO MENSALMENTE</p>
                            </div>
                            <div style="text-align:right;">
                                <p style="margin:0; font-size:1rem; font-weight:bold;">R$ 9,90</p>
                            </div>
                        </div>
                    </div>

                    <button onclick="irParaPagamento()" style="width:100%; padding:15px; border-radius:15px; background:white; color:black; border:none; font-family:'Orbitron'; font-weight:bold; font-size:0.9rem; margin-bottom:20px; cursor:pointer; transition: 0.2s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">ATIVAR AGORA</button>

                    <div style="border:1px solid #222; background:#000; padding:12px; border-radius:15px;">
                        <p style="color:#555; font-size:0.55rem; margin-bottom:8px; font-weight:bold;">RESGATAR CÓDIGO DE ACESSO</p>
                        <div style="display:flex; gap:5px;">
                            <input type="text" id="access-code-input" placeholder="DIGITE AQUI" style="flex:1; background:#111; border:1px solid #333; padding:8px; border-radius:8px; color:#ffcc00; font-family:'Orbitron'; font-size:0.65rem; text-align:center; outline:none;">
                            <button onclick="validarPrimosPlus()" style="background:#222; color:white; border:none; padding:8px 12px; border-radius:8px; font-size:0.6rem; font-family:'Orbitron'; cursor:pointer;">RESGATAR</button>
                        </div>
                    </div>

                    <div style="margin-top:15px; display:flex; justify-content:center; gap:10px;">
                        <span style="color:#444; font-size:0.5rem; text-decoration:underline; cursor:pointer;">Termos de Uso</span>
                        <span style="color:#444; font-size:0.5rem; text-decoration:underline; cursor:pointer;">Política de Privacidade</span>
                    </div>

                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        modal = document.getElementById('modal-primos-plus');
    }
    modal.style.display = 'flex';
}

function selecionarPlano(tipo) {
    window.planoSelecionado = tipo;
    const anual = document.getElementById('card-anual');
    const mensal = document.getElementById('card-mensal');

    if (tipo === 'anual') {
        anual.style.border = '2px solid #ffcc00';
        anual.style.background = 'rgba(255,204,0,0.05)';
        mensal.style.border = '1px solid #333';
        mensal.style.background = '#1a1a1c';
    } else {
        mensal.style.border = '2px solid #ffcc00';
        mensal.style.background = 'rgba(255,204,0,0.05)';
        anual.style.border = '1px solid #333';
        anual.style.background = '#1a1a1c';
    }
}

function irParaPagamento() {
    const plano = window.planoSelecionado === 'anual' ? 'Anual (R$ 39,90)' : 'Mensal (R$ 9,90)';
    alert("💸 REDIRECIONANDO PARA O PAGAMENTO...\n\nVocê selecionou o Plano " + plano + ".\n\nAproveite as vantagens do Primos Plus!");
}

function validarPrimosPlus() {
    const code = document.getElementById('access-code-input').value.trim().toUpperCase();
    if (code === "VITINHO" || code === "PRIMOS-FREE") {
        alert("💎 PRIMOS PLUS ATIVADO COM SUCESSO!");
        const toggle = document.getElementById('narrator-toggle');
        if(toggle) {
            toggle.disabled = false;
            toggle.parentElement.style.opacity = "1";
        }
        document.getElementById('modal-primos-plus').style.display = 'none';
    } else {
        alert("❌ CÓDIGO INVÁLIDO");
    }
}
// Garante que o modal de nomes exista na página
function verificarModalNomes() {
    let modal = document.getElementById('modal-names');
    if (!modal) {
        const html = `
            <div id="modal-names" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:40000; justify-content:center; align-items:center; backdrop-filter:blur(15px); font-family:'Orbitron', sans-serif;">
                <div style="background:#121214; padding:25px; border-radius:30px; width:90%; max-width:380px; border:1px solid rgba(255,255,255,0.1); color:white;">
                    <h2 style="text-align:center; font-size:1.2rem; margin-bottom:20px;">JOGADORES</h2>
                    <div id="names-container" style="max-height:300px; overflow-y:auto; margin-bottom:20px;"></div>
                    <button onclick="saveNames()" style="width:100%; padding:15px; border-radius:15px; background:#fff; color:#000; border:none; font-family:'Orbitron'; font-weight:bold; cursor:pointer;">SALVAR CONFIGURAÇÃO</button>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    }
}

// Atualiza a função openNames para sempre verificar o modal antes
const originalOpenNames = window.openNames;
window.openNames = function() {
    verificarModalNomes();
    if (typeof renderNames === "function") renderNames();
    document.getElementById('modal-names').style.display = 'flex';
};