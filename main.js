// --- DESAFIO 1: O LABIRINTO ---
function escolhaCaminho(direcao) {
    let mensagem = "";
    
    if (direcao === "esquerda") {
        mensagem = "⚔️ Você encontrou um monstro! Prepare sua espada!";
    } else if (direcao === "direita") {
        mensagem = "🤫 Tudo está muito calmo... Você encontrou uma passagem secreta.";
    } else {
        mensagem = "🧘 Você decidiu meditar e recuperou suas energias.";
    }
    
    console.log(mensagem);
    document.getElementById("resultado-labirinto").innerText = mensagem;
}

// --- DESAFIO 2: VALIDAÇÃO DE FORMULÁRIO ---
document.getElementById("btn-enviar").addEventListener("click", function() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const msgFinal = document.getElementById("msg-form");

    // RegEx para validar apenas letras (sem caracteres especiais)
    const regexNome = /^[a-zA-ZÀ-ÿ\s]+$/;
    // RegEx para validar formato de e-mail básico
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexNome.test(nome)) {
        msgFinal.innerText = "❌ Erro: O nome não deve conter símbolos ou números!";
        msgFinal.style.color = "#ff4d4d";
    } else if (!regexEmail.test(email)) {
        msgFinal.innerText = "❌ Erge: O pergaminho de e-mail está em formato inválido!";
        msgFinal.style.color = "#ff4d4d";
    } else {
        msgFinal.innerText = `✅ Sucesso! Bem-vindo à guilda, ${nome}!`;
        msgFinal.style.color = "#4ecca3";
        console.log("Dados Validados:", { nome, email });
    }
});