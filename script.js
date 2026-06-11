// Aguarda o carregamento completo do DOM para evitar erros de execução
document.addEventListener("DOMContentLoaded", () => {
    
    // --- FUNCIONALIDADE 1: Modo Escuro (Acessibilidade) ---
    const btnDarkMode = document.getElementById("toggle-dark-mode");
    
    btnDarkMode.addEventListener("click", () => {
        // Alterna a classe no elemento body
        document.body.classList.toggle("dark-mode");
        
        // Altera o texto do botão para dar feedback visual correto
        if (document.body.classList.contains("dark-mode")) {
            btnDarkMode.textContent = "☀️ Modo Claro";
        } else {
            btnDarkMode.textContent = "🌓 Modo Escuro";
        }
    });

    // --- FUNCIONALIDADE 2: Saudação Personalizada ---
    const inputNome = document.getElementById("username");
    const btnSalvarNome = document.getElementById("btn-salvar-nome");
    const campoSaudacao = document.getElementById("saudacao");

    btnSalvarNome.addEventListener("click", () => {
        const nomeUsuario = inputNome.value.trim();
        
        // Estrutura de decisão para verificar se o campo não está vazio
        if (nomeUsuario !== "") {
            campoSaudacao.textContent = `Olá, ${nomeUsuario}! Vamos mudar o mundo?`;
            inputNome.value = ""; // Limpa o campo após o envio
        } else {
            alert("Por favor, digite um nome válido para personalização.");
        }
    });

    // --- FUNCIONALIDADE 3: Contador e Simulador Interativo ---
    const checkboxes = document.querySelectorAll(".eco-option");
    const contadorPontos = document.getElementById("score-counter");
    const textoFeedback = document.getElementById("score-feedback");

    // Função interna para recalcular a pontuação com base nos itens selecionados
    function calcularSustentabilidade() {
        let pontuacaoTotal = 0;

        // Passa por cada checkbox somando o valor se estiver marcado
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                pontuacaoTotal += parseInt(checkbox.value);
            }
        });

        // Atualiza o contador na tela em tempo real
        contadorPontos.textContent = pontuacaoTotal;

        // Atualiza a mensagem de feedback dependendo do score atingido
        if (pontuacaoTotal === 0) {
            textoFeedback.textContent = "Sua fazenda ainda não adotou práticas sustentáveis.";
            textoFeedback.style.color = "#e74c3c";
        } else if (pontuacaoTotal > 0 && pontuacaoTotal < 70) {
            textoFeedback.textContent = "Bom começo! Mas ainda podemos equilibrar melhor a produção.";
            textoFeedback.style.color = "#f39c12";
        } else {
            textoFeedback.textContent = "Excelente! Sua propriedade é um modelo de Agro Sustentável! 🌱";
            textoFeedback.style.color = "#27ae60";
        }
    }

    // Adiciona o evento de escuta para cada alteração nas opções do simulador
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", calcularSustentabilidade);
    });
});