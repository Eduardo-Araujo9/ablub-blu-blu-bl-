// Função principal vulnerável a colisões por ordem de caracteres
function calcula_hash(texto) {
    if (!texto) return null;
    let soma = 0;
    for (let i = 0; i < texto.length; i++) {
        soma += texto.charCodeAt(i);
    }
    return soma % 1000;
}

// Elementos do DOM
const input1 = document.getElementById('palavra1');
const input2 = document.getElementById('palavra2');
const spanHash1 = document.getElementById('hash1');
const spanHash2 = document.getElementById('hash2');
const btnTestar = document.getElementById('btn-testar');
const btnExemplo = document.getElementById('btn-exemplo');
const btnLimpar = document.getElementById('btn-limpar');
const resultadoBox = document.getElementById('resultado-box');
const consoleLog = document.getElementById('console-log');

// Atualiza o cálculo em tempo real enquanto o usuário digita
function atualizarHashesEmTempoReal() {
    const val1 = input1.value.trim();
    const val2 = input2.value.trim();

    spanHash1.textContent = val1.length > 0 ? calcula_hash(val1) : '-';
    spanHash2.textContent = val2.length > 0 ? calcula_hash(val2) : '-';
}

input1.addEventListener('input', atualizarHashesEmTempoReal);
input2.addEventListener('input', atualizarHashesEmTempoReal);

// Registra mensagens no console visual e no DevTools
function registrarLog(mensagem) {
    console.log(mensagem);
    const linha = document.createElement('div');
    linha.className = 'log-entry';
    const hora = new Date().toLocaleTimeString();
    linha.textContent = `[${hora}] ${mensagem}`;
    consoleLog.appendChild(linha);
    consoleLog.scrollTop = consoleLog.scrollHeight;
}

// Valida se houve colisão
function verificarColisao() {
    const p1 = input1.value.trim();
    const p2 = input2.value.trim();

    if (p1.length < 2 || p2.length < 2) {
        resultadoBox.className = 'result-error';
        resultadoBox.textContent = 'Erro: Ambas as palavras precisam ter pelo menos 2 letras.';
        registrarLog(`Falha na validação: entradas muito curtas ("${p1}", "${p2}").`);
        return;
    }

    if (p1.toLowerCase() === p2.toLowerCase()) {
        resultadoBox.className = 'result-error';
        resultadoBox.textContent = 'Atenção: As palavras precisam ser diferentes entre si!';
        registrarLog(`Teste inválido: palavras idênticas ("${p1}").`);
        return;
    }

    const h1 = calcula_hash(p1);
    const h2 = calcula_hash(p2);

    registrarLog(`Testando "${p1}" (Hash: ${h1}) vs "${p2}" (Hash: ${h2})`);

    if (h1 === h2) {
        resultadoBox.className = 'result-success';
        resultadoBox.textContent = `COLISÃO ENCONTRADA! "${p1}" e "${p2}" geraram exatamente o hash ${h1}.`;
        registrarLog(`SUCESSO: Colisão detectada no valor ${h1}!`);
    } else {
        resultadoBox.className = 'result-neutral';
        resultadoBox.textContent = `Sem colisão: "${p1}" (${h1}) e "${p2}" (${h2}) possuem hashes diferentes.`;
    }
}

btnTestar.addEventListener('click', verificarColisao);

// Preenche um exemplo prático de anagrama
btnExemplo.addEventListener('click', () => {
    input1.value = 'AMOR';
    input2.value = 'ROMA';
    atualizarHashesEmTempoReal();
    verificarColisao();
});

// Limpa o console
btnLimpar.addEventListener('click', () => {
    consoleLog.innerHTML = '<div class="log-entry">> Console limpo.</div>';
});