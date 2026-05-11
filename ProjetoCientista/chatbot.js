// chatbot.js - Assistente Virtual SmartFound

document.addEventListener("DOMContentLoaded", function() {
    
    if (document.getElementById("chatbot-container")) return;
    
    const container = document.createElement("div");
    container.id = "chatbot-container";
    
    const botao = document.createElement("div");
    botao.id = "chatbot-button";
    botao.innerHTML = '<i class="fa-solid fa-comment-dots"></i>';
    
    const janela = document.createElement("div");
    janela.id = "chatbot-window";
    janela.style.display = "none";
    
    const header = document.createElement("div");
    header.id = "chatbot-header";
    header.innerHTML = `
        <span>🤖 SmartBot - Assistente IA</span>
        <button id="chatbot-close">✖</button>
    `;
    
    const messagesDiv = document.createElement("div");
    messagesDiv.id = "chatbot-messages";
    messagesDiv.innerHTML = `
        <div class="bot-msg">👋 Olá! Sou o assistente do SmartFound. Como posso ajudar?</div>
        <div class="bot-msg">💡 Você pode perguntar sobre:<br>• Como cadastrar objetos<br>• Como funciona a IA<br>• Ver estatísticas<br>• Falar com atendente</div>
    `;
    
    const inputArea = document.createElement("div");
    inputArea.id = "chatbot-input-area";
    inputArea.innerHTML = `
        <input type="text" id="chatbot-input" placeholder="Digite sua pergunta...">
        <button id="chatbot-send"><i class="fa-solid fa-paper-plane"></i></button>
    `;
    
    janela.appendChild(header);
    janela.appendChild(messagesDiv);
    janela.appendChild(inputArea);
    container.appendChild(botao);
    container.appendChild(janela);
    document.body.appendChild(container);
    
    const style = document.createElement("style");
    style.textContent = `
        #chatbot-container {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
        }
        #chatbot-button {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            transition: all 0.3s;
        }
        #chatbot-button:hover {
            transform: scale(1.1);
        }
        #chatbot-button i {
            font-size: 28px;
            color: white;
        }
        #chatbot-window {
            position: absolute;
            bottom: 80px;
            right: 0;
            width: 350px;
            height: 500px;
            background: #1e293b;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            border: 1px solid #334155;
            animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        #chatbot-header {
            background: linear-gradient(135deg, #0f172a, #1e293b);
            color: white;
            padding: 15px 18px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 600;
            border-bottom: 1px solid #334155;
        }
        #chatbot-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 20px;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            transition: background 0.2s;
        }
        #chatbot-close:hover { background: rgba(255,255,255,0.2); }
        #chatbot-messages {
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: #0f172a;
        }
        .bot-msg, .user-msg {
            max-width: 85%;
            padding: 10px 14px;
            border-radius: 18px;
            font-size: 14px;
            line-height: 1.5;
            word-wrap: break-word;
        }
        .bot-msg {
            background: #1e293b;
            color: white;
            align-self: flex-start;
            border-bottom-left-radius: 4px;
        }
        .user-msg {
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            color: white;
            align-self: flex-end;
            border-bottom-right-radius: 4px;
        }
        #chatbot-input-area {
            display: flex;
            padding: 12px;
            border-top: 1px solid #334155;
            background: #1e293b;
            gap: 8px;
        }
        #chatbot-input {
            flex: 1;
            padding: 12px 16px;
            border: 1px solid #334155;
            border-radius: 24px;
            outline: none;
            font-size: 14px;
            font-family: inherit;
            background: #0f172a;
            color: white;
        }
        #chatbot-input:focus { border-color: #0ea5e9; }
        #chatbot-send {
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            border: none;
            border-radius: 50%;
            width: 42px;
            height: 42px;
            cursor: pointer;
            color: white;
            transition: all 0.2s;
        }
        #chatbot-send:hover { transform: scale(1.05); }
        @media (max-width: 500px) {
            #chatbot-window { width: 320px; right: -10px; height: 480px; }
        }
    `;
    document.head.appendChild(style);
    
    const botaoChat = document.getElementById("chatbot-button");
    const janelaChat = document.getElementById("chatbot-window");
    const closeBtn = document.getElementById("chatbot-close");
    const sendBtn = document.getElementById("chatbot-send");
    const inputField = document.getElementById("chatbot-input");
    const messagesContainer = document.getElementById("chatbot-messages");
    
    botaoChat.onclick = () => {
        janelaChat.style.display = janelaChat.style.display === "none" ? "flex" : "none";
    };
    closeBtn.onclick = () => { janelaChat.style.display = "none"; };
    
    function addMessage(text, isUser = false) {
        const msgDiv = document.createElement("div");
        msgDiv.className = isUser ? "user-msg" : "bot-msg";
        msgDiv.innerText = text;
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function getBotResponse(msg) {
        const lowerMsg = msg.toLowerCase();
        if (lowerMsg.includes("cadastrar") || lowerMsg.includes("como")) {
            return "📦 Para cadastrar um objeto:\n\n1. Clique em 'Perdi um Objeto' ou 'Encontrei um Objeto'\n2. Preencha todos os campos\n3. Adicione uma foto se possível\n4. Clique em 'Cadastrar Objeto'";
        }
        if (lowerMsg.includes("ia") || lowerMsg.includes("inteligência")) {
            return "🤖 A IA compara nome (40%), cor (25%), local (20%) e descrição (15%). Quando a similaridade ultrapassa 60%, mostra alerta no mural!";
        }
        if (lowerMsg.includes("estatística") || lowerMsg.includes("dados")) {
            const objetos = JSON.parse(localStorage.getItem("objetos")) || [];
            const perdidos = objetos.filter(o => o.tipo === "Perdido").length;
            const encontrados = objetos.filter(o => o.tipo === "Encontrado").length;
            return `📊 Estatísticas:\n📦 Total: ${objetos.length}\n🔴 Perdidos: ${perdidos}\n🟢 Encontrados: ${encontrados}`;
        }
        if (lowerMsg.includes("atendente") || lowerMsg.includes("humano")) {
            return "👨‍💼 Solicitação enviada! Um atendente entrará em contato em breve pelo e-mail cadastrado.";
        }
        if (lowerMsg.includes("oi") || lowerMsg.includes("olá")) {
            return "👋 Olá! Como posso ajudar você hoje?";
        }
        if (lowerMsg.includes("obrigado")) {
            return "😊 Por nada! Estou aqui para ajudar.";
        }
        if (lowerMsg.includes("tchau")) {
            return "👋 Até mais! Volte sempre ao SmartFound!";
        }
        return "🤔 Não entendi. Pergunte sobre: cadastro, IA, estatísticas, atendente, ou diga 'oi' ou 'tchau'.";
    }
    
    function sendMessage() {
        const text = inputField.value.trim();
        if (!text) return;
        addMessage(text, true);
        inputField.value = "";
        addMessage("🤖 Digitando...", false);
        setTimeout(() => {
            const lastMsg = messagesContainer.lastChild;
            if (lastMsg && lastMsg.innerText === "🤖 Digitando...") lastMsg.remove();
            addMessage(getBotResponse(text), false);
        }, 600);
    }
    
    sendBtn.onclick = sendMessage;
    inputField.onkeypress = (e) => { if (e.key === "Enter") sendMessage(); };
    
    console.log("✅ Chatbot SmartFound iniciado!");
});