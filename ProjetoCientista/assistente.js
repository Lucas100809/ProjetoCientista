// assistente.js - Sofia, Assistente Virtual Moderna

class AssistenteVirtual {
    constructor() {
        this.nome = "Sofia";
        this.mensagemElement = document.getElementById("mensagemPrincipal");
        this.typingIndicator = document.getElementById("typingIndicator");
        this.chatHistory = document.getElementById("chatHistory");
        this.avatarCircle = document.getElementById("avatarCircle");
        
        // Dados do sistema
        this.atualizarEstatisticas();
        this.usuarioNome = localStorage.getItem("usuarioNome") || "Visitante";
        
        // Histórico de conversa
        this.conversa = [];
        
        this.initEventListeners();
        this.carregarConversa();
        
        // Boas-vindas personalizada
        setTimeout(() => {
            this.mostrarMensagem(`Olá ${this.usuarioNome}! Eu sou a Sofia, sua assistente virtual. Como posso ajudar você hoje?`, false);
        }, 500);
    }
    
    atualizarEstatisticas() {
        const objetos = JSON.parse(localStorage.getItem("objetos")) || [];
        const perdidos = objetos.filter(o => o.tipo === "Perdido").length;
        const encontrados = objetos.filter(o => o.tipo === "Encontrado").length;
        
        this.estatisticas = {
            total: objetos.length,
            perdidos: perdidos,
            encontrados: encontrados,
            matches: this.calcularMatches(objetos)
        };
    }
    
    calcularMatches(objetos) {
        let matches = 0;
        const nomes = new Set();
        
        objetos.forEach(obj => {
            const nomeNorm = obj.nome.toLowerCase();
            if (nomes.has(nomeNorm)) {
                matches++;
            } else {
                nomes.add(nomeNorm);
            }
        });
        
        return matches;
    }
    
    initEventListeners() {
        // Botão enviar
        document.getElementById("btnEnviar").addEventListener("click", () => {
            const input = document.getElementById("inputTexto");
            const text = input.value.trim();
            if (text) {
                this.processarComando(text);
                input.value = "";
            }
        });
        
        // Enter no input
        document.getElementById("inputTexto").addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                document.getElementById("btnEnviar").click();
            }
        });
        
        // Botões rápidos
        document.querySelectorAll(".quick-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const comando = btn.getAttribute("data-comando");
                this.processarComando(comando);
            });
        });
        
        // Click no avatar para animação
        this.avatarCircle.addEventListener("click", () => {
            this.animarAvatar("piscada");
            this.processarComando("oi");
        });
    }
    
    async processarComando(texto) {
        const comando = texto.toLowerCase().trim();
        
        // Mostrar mensagem do usuário no histórico
        this.mostrarMensagem(texto, true);
        
        // Mostrar indicador de digitação
        this.mostrarDigitando(true);
        
        // Processar com diferentes tipos de resposta
        setTimeout(() => {
            let resposta = this.gerarResposta(comando);
            this.mostrarDigitando(false);
            this.mostrarMensagem(resposta, false);
            this.animarAvatar("falando");
            setTimeout(() => this.animarAvatar("normal"), 1000);
        }, 800);
    }
    
    gerarResposta(comando) {
        this.atualizarEstatisticas();
        
        // Saudação
        if (comando.match(/oi|olá|opa|e aí|salve|ola|hey|hi/i)) {
            return `Olá ${this.usuarioNome}! ✨ Que bom te ver por aqui. Como posso ajudar você hoje?`;
        }
        
        // Como cadastrar
        else if (comando.match(/cadastrar|registrar|como|add|adicionar|cadastro|registro/i)) {
            return `📦 **Como cadastrar um objeto:**\n\n1️⃣ Clique nos botões "Perdi um Objeto" ou "Encontrei um Objeto" na página principal\n2️⃣ Preencha todos os campos: nome, cor, local, data e descrição\n3️⃣ Adicione uma foto se possível\n4️⃣ Clique em "Cadastrar Objeto"\n\n💡 **Dica:** Quanto mais detalhes, melhor a IA vai identificar matches!`;
        }
        
        // Estatísticas
        else if (comando.match(/estatísticas|estatistica|dados|numeros|quantos|total|números/i)) {
            return `📊 **Estatísticas do SmartFound**\n\n📦 Total de objetos: ${this.estatisticas.total}\n🔴 Objetos perdidos: ${this.estatisticas.perdidos}\n🟢 Objetos encontrados: ${this.estatisticas.encontrados}\n🎯 Matches encontrados: ${this.estatisticas.matches}\n\n🤖 A IA está analisando constantemente para encontrar mais correspondências!`;
        }
        
        // Ver matches
        else if (comando.match(/match|compatibilidade|encontrou|relacionados|correspondentes|compatível/i)) {
            const objetos = JSON.parse(localStorage.getItem("objetos")) || [];
            const matches = [];
            const vistos = new Set();
            
            objetos.forEach(obj => {
                const nomeNorm = obj.nome.toLowerCase();
                if (vistos.has(nomeNorm)) {
                    const igual = objetos.find(o => o.nome.toLowerCase() === nomeNorm && o !== obj);
                    if (igual && !matches.find(m => m.nome === obj.nome)) {
                        matches.push({
                            nome: obj.nome,
                            tipo1: obj.tipo,
                            tipo2: igual.tipo
                        });
                    }
                } else {
                    vistos.add(nomeNorm);
                }
            });
            
            if (matches.length > 0) {
                let resposta = `🎯 **Possíveis Compatibilidades Encontradas:**\n\n`;
                matches.slice(0, 5).forEach(m => {
                    resposta += `• ${m.nome} (${m.tipo1} ↔ ${m.tipo2})\n`;
                });
                if (matches.length > 5) {
                    resposta += `\n📌 E mais ${matches.length - 5} outras compatibilidades...`;
                }
                resposta += `\n\n💡 Acesse o mural da página principal para ver todos os detalhes!`;
                return resposta;
            } else {
                return `🔍 **Nenhuma compatibilidade encontrada no momento.**\n\nContinue cadastrando objetos que a IA vai analisando automaticamente! Quanto mais dados, mais precisas ficam as correspondências.`;
            }
        }
        
        // Como funciona a IA
        else if (comando.match(/ia|inteligência|como funciona|algoritmo|analisa|funciona/i)) {
            return `🤖 **Como funciona a Inteligência Artificial do SmartFound?**\n\nMinha IA analisa 4 aspectos principais dos objetos:\n\n🎯 **Nome** - 40% de peso\n🎨 **Cor** - 25% de peso\n📍 **Local** - 20% de peso\n📝 **Descrição** - 15% de peso\n\n✅ Quando a similaridade ultrapassa 60%, eu mostro um alerta no mural!\n📈 Quanto mais objetos cadastrados, mais precisa eu fico!\n\n🎓 Já analisei ${this.estatisticas.total} objetos até agora!`;
        }
        
        // Dica/Sugestão
        else if (comando.match(/dica|sugestão|recomenda|ideia|sugestao|recomendacao/i)) {
            const dicas = [
                "💡 Que tal cadastrar aquele objeto que você perdeu recentemente? Quanto mais cedo cadastrar, maiores as chances de encontrar!",
                "📸 Tente adicionar fotos aos objetos! Isso ajuda muito na identificação visual pelos usuários.",
                "✍️ Quanto mais detalhes você colocar na descrição, melhor a IA consegue encontrar matches!",
                "👥 Compartilhe o SmartFound com seus amigos! Quanto mais gente usando, mais objetos são encontrados!",
                "📅 Não esqueça de marcar a data correta do desaparecimento ou encontro do objeto!",
                "🔍 Cadastre objetos perdidos E encontrados! A IA precisa dos dois lados para fazer os matches!",
                "🏆 Você já ajudou alguém a encontrar um objeto? Continue usando o SmartFound e faça a diferença!"
            ];
            return dicas[Math.floor(Math.random() * dicas.length)];
        }
        
        // Ajuda
        else if (comando.match(/ajuda|comandos|o que fazer|ajudar|não sei|duvida|dúvida/i)) {
            return `🆘 **Central de Ajuda - SmartFound**\n\nPosso ajudar com várias coisas! Aqui estão os comandos disponíveis:\n\n📦 **Como cadastrar objetos**\n📊 **Ver estatísticas do sistema**\n🎯 **Encontrar matches/compatibilidades**\n🤖 **Como funciona a IA**\n💡 **Pedir uma dica**\n👋 **Saudações**\n\n💬 Você pode digitar suas perguntas normalmente ou usar os botões rápidos acima. Estou aqui para ajudar!`;
        }
        
        // Despedida
        else if (comando.match(/tchau|adeus|até logo|sair|encerrar|obrigado|valeu|flw|falou|até mais/i)) {
            return `👋 Foi um prazer ajudar você, ${this.usuarioNome}!\n\nContinue usando o SmartFound para ajudar outras pessoas a reencontrarem seus objetos perdidos. Estou sempre aqui quando precisar!\n\n✨ Tenha um ótimo dia! ✨`;
        }
        
        // Nome do usuário
        else if (comando.match(/meu nome|quem sou|como me chamo|qual meu nome/i)) {
            return `📝 Seu nome é **${this.usuarioNome}**! Foi o que você cadastrou no login. Quer mudar? Você pode alterar nas configurações do sistema.`;
        }
        
        // Sobre a Sofia
        else if (comando.match(/quem é você|o que você faz|sofia|assistente/i)) {
            return `🤖 **Olá! Eu sou a Sofia!**\n\nSou a assistente virtual inteligente do SmartFound. Minha missão é ajudar você a encontrar objetos perdidos e conectar pessoas!\n\n✨ **Minhas habilidades:**\n• Responder perguntas sobre o sistema\n• Mostrar estatísticas em tempo real\n• Encontrar matches entre objetos\n• Dar dicas úteis\n• Ajudar no cadastro de objetos\n\nComo posso ajudar você hoje?`;
        }
        
        // Limpar conversa
        else if (comando.match(/limpar|clear|apagar conversa|reset/i)) {
            this.conversa = [];
            this.salvarConversa();
            this.chatHistory.innerHTML = '';
            return `🧹 Conversa limpa! Como posso ajudar você agora?`;
        }
        
        // Resposta padrão
        else {
            return `🤔 **Não entendi completamente...**\n\nVocê pode perguntar sobre:\n📦 Como cadastrar objetos\n📊 Estatísticas do sistema\n🎯 Ver matches/compatibilidades\n🤖 Como funciona a IA\n💡 Dicas e sugestões\n🆘 Ajuda com o sistema\n👋 Saudação ou despedida\n\n💬 Tente reformular sua pergunta! Estou aqui para ajudar. 😊`;
        }
    }
    
    mostrarMensagem(mensagem, isUser = false) {
        const now = new Date();
        const hora = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `history-message ${isUser ? 'user' : 'assistant'}`;
        
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.innerHTML = mensagem.replace(/\n/g, '<br>');
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        timeSpan.textContent = hora;
        
        messageDiv.appendChild(bubble);
        messageDiv.appendChild(timeSpan);
        
        this.chatHistory.appendChild(messageDiv);
        this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
        
        // Atualizar mensagem principal
        if (!isUser) {
            this.mensagemElement.innerHTML = mensagem.replace(/\n/g, '<br>');
        }
        
        // Salvar conversa
        this.conversa.push({ texto: mensagem, isUser, hora });
        this.salvarConversa();
    }
    
    mostrarDigitando(ativo) {
        if (ativo) {
            this.typingIndicator.style.display = 'flex';
        } else {
            this.typingIndicator.style.display = 'none';
        }
    }
    
    animarAvatar(acao) {
        const icon = this.avatarCircle.querySelector("i");
        
        switch(acao) {
            case "falando":
                icon.style.animation = "pulse 0.5s infinite";
                icon.className = "fa-solid fa-comment-dots";
                break;
            case "piscada":
                icon.style.transform = "scale(0.9)";
                setTimeout(() => {
                    icon.style.transform = "scale(1)";
                }, 200);
                break;
            default:
                icon.style.animation = "";
                icon.className = "fa-solid fa-face-smile-wink";
        }
    }
    
    carregarConversa() {
        const salva = localStorage.getItem("conversa_assistente");
        if (salva) {
            this.conversa = JSON.parse(salva);
            this.conversa.forEach(msg => {
                const now = new Date();
                const messageDiv = document.createElement('div');
                messageDiv.className = `history-message ${msg.isUser ? 'user' : 'assistant'}`;
                
                const bubble = document.createElement('div');
                bubble.className = 'message-bubble';
                bubble.innerHTML = msg.texto.replace(/\n/g, '<br>');
                
                const timeSpan = document.createElement('span');
                timeSpan.className = 'message-time';
                timeSpan.textContent = msg.hora || "00:00";
                
                messageDiv.appendChild(bubble);
                messageDiv.appendChild(timeSpan);
                this.chatHistory.appendChild(messageDiv);
            });
            this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
        }
    }
    
    salvarConversa() {
        // Manter apenas as últimas 50 mensagens
        if (this.conversa.length > 50) {
            this.conversa = this.conversa.slice(-50);
        }
        localStorage.setItem("conversa_assistente", JSON.stringify(this.conversa));
    }
}

// Inicializar quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
    window.assistente = new AssistenteVirtual();
});