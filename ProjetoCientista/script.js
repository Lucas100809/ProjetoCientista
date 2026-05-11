// script.js - Versão Completa com QR Code, Filtros, Exportação e IA Avançada

// ========== VARIÁVEIS GLOBAIS ==========
let objetos = JSON.parse(localStorage.getItem("objetos")) || [];
let graficoCompatibilidades = null;

const btnPerdido = document.getElementById("btnPerdido");
const btnEncontrado = document.getElementById("btnEncontrado");
const telaPerdido = document.getElementById("telaPerdido");
const telaEncontrado = document.getElementById("telaEncontrado");
const listaObjetos = document.getElementById("listaObjetos");
const mensagemIA = document.getElementById("mensagemIA");

// ========== FUNÇÕES AUXILIARES ==========
function removerAcentos(texto) {
    if (!texto) return "";
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function mostrarToast(mensagem, tipo = "info") {
    const toastExistente = document.querySelector(".toast-notification");
    if (toastExistente) toastExistente.remove();
    
    const toast = document.createElement("div");
    toast.className = `toast-notification toast-${tipo}`;
    toast.innerHTML = `
        <i class="fa-solid ${tipo === 'success' ? 'fa-check-circle' : tipo === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${mensagem}</span>
    `;
    
    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.right = "30px";
    toast.style.backgroundColor = tipo === "success" ? "#10b981" : tipo === "error" ? "#ef4444" : "#0ea5e9";
    toast.style.color = "white";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "12px";
    toast.style.fontSize = "14px";
    toast.style.fontWeight = "500";
    toast.style.zIndex = "10000";
    toast.style.display = "flex";
    toast.style.alignItems = "center";
    toast.style.gap = "10px";
    toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    toast.style.animation = "slideInRight 0.3s ease";
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = "slideOutRight 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========== EVENTOS DOS BOTÕES ==========
btnPerdido.addEventListener("click", () => {
    telaPerdido.style.display = "block";
    telaEncontrado.style.display = "none";
    window.scrollTo({ top: telaPerdido.offsetTop - 100, behavior: "smooth" });
});

btnEncontrado.addEventListener("click", () => {
    telaEncontrado.style.display = "block";
    telaPerdido.style.display = "none";
    window.scrollTo({ top: telaEncontrado.offsetTop - 100, behavior: "smooth" });
});

// ========== CADASTRO DE OBJETOS ==========
const formPerdido = document.getElementById("formPerdido");
formPerdido.addEventListener("submit", (e) => {
    e.preventDefault();
    cadastrarObjeto("Perdido", "nomeObjeto", "corObjeto", "localObjeto", "descricaoObjeto", "imagemObjeto", "dataObjeto");
    formPerdido.reset();
    mostrarToast("✅ Objeto perdido cadastrado com sucesso!", "success");
});

const formEncontrado = document.getElementById("formEncontrado");
formEncontrado.addEventListener("submit", (e) => {
    e.preventDefault();
    cadastrarObjeto("Encontrado", "nomeEncontrado", "corEncontrado", "localEncontrado", "descricaoEncontrado", "imagemEncontrado", "dataEncontrado");
    formEncontrado.reset();
    mostrarToast("✅ Objeto encontrado cadastrado com sucesso!", "success");
});

function cadastrarObjeto(tipo, nomeId, corId, localId, descricaoId, imagemId, dataId) {
    const nome = document.getElementById(nomeId).value;
    const cor = document.getElementById(corId).value;
    const local = document.getElementById(localId).value;
    const descricao = document.getElementById(descricaoId).value;
    const data = document.getElementById(dataId).value;

    const imagemInput = document.getElementById(imagemId);
    let imagem = "https://placehold.co/600x400?text=SmartFound";

    if (imagemInput.files[0]) {
        imagem = URL.createObjectURL(imagemInput.files[0]);
    }

    objetos.push({
        tipo,
        nome,
        cor,
        local,
        descricao,
        data,
        imagem,
        id: Date.now(),
        dataCadastro: new Date().toISOString()
    });

    localStorage.setItem("objetos", JSON.stringify(objetos));
    filtrarObjetos();
    analisarIA();
}

// ========== FUNÇÃO DE COMPATIBILIDADE IA ==========
function calcularCompatibilidade(obj1, obj2) {
    let pontos = 0;

    const nome1 = removerAcentos(obj1.nome.toLowerCase());
    const nome2 = removerAcentos(obj2.nome.toLowerCase());
    const cor1 = removerAcentos(obj1.cor.toLowerCase());
    const cor2 = removerAcentos(obj2.cor.toLowerCase());
    const local1 = removerAcentos(obj1.local.toLowerCase());
    const local2 = removerAcentos(obj2.local.toLowerCase());
    const desc1 = removerAcentos((obj1.descricao || "").toLowerCase());
    const desc2 = removerAcentos((obj2.descricao || "").toLowerCase());

    if (nome1 === nome2) pontos += 40;
    else if (nome1.includes(nome2) || nome2.includes(nome1)) pontos += 20;

    if (cor1 === cor2) pontos += 25;
    else if (cor1.includes(cor2) || cor2.includes(cor1)) pontos += 12;

    if (local1 === local2) pontos += 20;
    else if (local1.includes(local2) || local2.includes(local1)) pontos += 10;

    const palavrasNome = nome1.split(" ");
    let matchDesc = false;
    for (let palavra of palavrasNome) {
        if (palavra.length > 3 && (desc1.includes(palavra) || desc2.includes(palavra))) {
            matchDesc = true;
            break;
        }
    }
    if (matchDesc) pontos += 15;

    return pontos;
}

function analisarIA() {
    let melhorCompatibilidade = 0;
    let obj1Match = null;
    let obj2Match = null;

    for (let i = 0; i < objetos.length; i++) {
        for (let j = i + 1; j < objetos.length; j++) {
            const pontos = calcularCompatibilidade(objetos[i], objetos[j]);
            if (pontos > melhorCompatibilidade) {
                melhorCompatibilidade = pontos;
                obj1Match = objetos[i];
                obj2Match = objetos[j];
            }
        }
    }

    if (melhorCompatibilidade >= 70) {
        mensagemIA.innerHTML = `
            <strong>🎉 ALTA PROBABILIDADE DE MATCH! (${melhorCompatibilidade}%)</strong><br><br>
            📦 ${obj1Match.nome} (${obj1Match.tipo}) ↔ 🔍 ${obj2Match.nome} (${obj2Match.tipo})<br><br>
            ✅ Recomendamos que os responsáveis entrem em contato para verificar o objeto.
        `;
    } else if (melhorCompatibilidade >= 50) {
        mensagemIA.innerHTML = `
            <strong>🔍 Possível compatibilidade (${melhorCompatibilidade}%)</strong><br><br>
            📦 ${obj1Match.nome} (${obj1Match.tipo}) ↔ 🔍 ${obj2Match.nome} (${obj2Match.tipo})
        `;
    } else {
        mensagemIA.innerHTML = `
            <strong>🤖 IA em Monitoramento Contínuo</strong><br><br>
            📊 Total de objetos analisados: ${objetos.length}<br>
            🎯 Nenhuma compatibilidade forte encontrada no momento.<br><br>
            💡 Dica: Cadastre objetos com mais detalhes para melhorar as correspondências!
        `;
    }
}

// ========== FILTROS E BUSCA ==========
function filtrarObjetos() {
    const buscaTermo = document.getElementById("buscaInput")?.value.toLowerCase() || "";
    const filtroTipo = document.getElementById("filtroTipo")?.value || "todos";
    const filtroCor = document.getElementById("filtroCor")?.value || "";
    
    let objetosFiltrados = JSON.parse(localStorage.getItem("objetos")) || [];
    
    if (filtroTipo !== "todos") {
        objetosFiltrados = objetosFiltrados.filter(obj => obj.tipo === filtroTipo);
    }
    
    if (filtroCor) {
        objetosFiltrados = objetosFiltrados.filter(obj => 
            obj.cor?.toLowerCase().includes(filtroCor.toLowerCase())
        );
    }
    
    if (buscaTermo) {
        objetosFiltrados = objetosFiltrados.filter(obj => 
            obj.nome?.toLowerCase().includes(buscaTermo) ||
            obj.descricao?.toLowerCase().includes(buscaTermo) ||
            obj.local?.toLowerCase().includes(buscaTermo)
        );
    }
    
    renderizarObjetosFiltrados(objetosFiltrados);
}

function renderizarObjetosFiltrados(objetosFiltrados) {
    if (!listaObjetos) return;
    
    listaObjetos.innerHTML = "";
    
    let perdidos = 0;
    let encontrados = 0;
    
    if (objetosFiltrados.length === 0) {
        listaObjetos.innerHTML = `
            <div style="text-align: center; padding: 60px; background: #1e293b; border-radius: 20px;">
                <i class="fa-solid fa-search" style="font-size: 50px; color: #64748b;"></i>
                <p style="margin-top: 20px; color: #94a3b8;">Nenhum objeto encontrado com esses filtros.</p>
            </div>
        `;
        document.getElementById("totalObjetos").innerText = "0";
        document.getElementById("totalPerdidos").innerText = "0";
        document.getElementById("totalEncontrados").innerText = "0";
        return;
    }
    
    objetosFiltrados.forEach(objeto => {
        if (objeto.tipo === "Perdido") perdidos++;
        else encontrados++;
        
        let alertaIA = "";
        objetosFiltrados.forEach(comparar => {
            if (objeto !== comparar && objeto.nome?.toLowerCase() === comparar.nome?.toLowerCase()) {
                alertaIA = `
                    <div class="ia-alerta">
                        <i class="fa-solid fa-robot"></i>
                        <strong>IA encontrou possível compatibilidade!</strong><br>
                        Compatível com: <strong>${comparar.nome}</strong> (${comparar.tipo})
                    </div>
                `;
            }
        });
        
        listaObjetos.innerHTML += `
            <div class="objeto" id="objeto-${objeto.id}">
                <img src="${objeto.imagem || 'https://placehold.co/600x400?text=SmartFound'}" alt="Imagem do objeto">
                <div class="objeto-info">
                    <span class="tipo ${objeto.tipo === 'Encontrado' ? 'encontrado' : ''}">
                        ${objeto.tipo === 'Perdido' ? '🔴 Perdido' : '🟢 Encontrado'}
                    </span>
                    <h3>${objeto.nome}</h3>
                    <p><strong>🎨 Cor:</strong> ${objeto.cor}</p>
                    <p><strong>📍 Local:</strong> ${objeto.local}</p>
                    <p><strong>📅 Data:</strong> ${objeto.data}</p>
                    <p><strong>📝 Descrição:</strong> ${objeto.descricao || "Sem descrição"}</p>
                    ${alertaIA}
                    
                    <div class="objeto-acoes">
                        <div class="qr-code-container" id="qr-${objeto.id}" style="margin: 15px 0; text-align: center;"></div>
                        
                        <div class="botoes-acoes">
                            <button class="btn-qr" onclick="gerarQRCode('${objeto.id}', '${objeto.nome}', '${objeto.tipo}')">
                                <i class="fa-solid fa-qrcode"></i> QR Code
                            </button>
                            <button class="btn-compartilhar" onclick="compartilharObjeto('${objeto.id}', '${objeto.nome}', '${objeto.tipo}')">
                                <i class="fa-solid fa-share-nodes"></i> Compartilhar
                            </button>
                            <button class="btn-whatsapp" onclick="enviarWhatsApp('${objeto.id}', '${objeto.nome}', '${objeto.tipo}')">
                                <i class="fa-brands fa-whatsapp"></i> WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
                <button class="excluir" onclick="excluirObjeto('${objeto.id}')">
                    🗑️ Excluir
                </button>
            </div>
        `;
    });
    
    document.getElementById("totalObjetos").innerText = objetosFiltrados.length;
    document.getElementById("totalPerdidos").innerText = perdidos;
    document.getElementById("totalEncontrados").innerText = encontrados;
    
    atualizarGrafico(objetosFiltrados);
}

// ========== GRÁFICO ==========
function atualizarGrafico(objetosParaGrafico) {
    const canvas = document.getElementById("graficoCompatibilidades");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    
    const compatibilidades = [];
    objetosParaGrafico.forEach(obj => {
        let encontrou = false;
        objetosParaGrafico.forEach(outro => {
            if (obj !== outro && obj.nome?.toLowerCase() === outro.nome?.toLowerCase() && !encontrou) {
                compatibilidades.push({ nome: obj.nome, compatibilidade: 85 });
                encontrou = true;
            }
        });
    });
    
    const topCompatibilidades = compatibilidades.slice(0, 5);
    
    if (graficoCompatibilidades) {
        graficoCompatibilidades.destroy();
    }
    
    if (topCompatibilidades.length > 0) {
        graficoCompatibilidades = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: topCompatibilidades.map(c => c.nome.length > 15 ? c.nome.substring(0, 12) + '...' : c.nome),
                datasets: [{
                    label: 'Taxa de Compatibilidade (%)',
                    data: topCompatibilidades.map(() => 85),
                    backgroundColor: '#0ea5e9',
                    borderRadius: 8,
                    barPercentage: 0.7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { position: 'top' },
                    title: { display: true, text: '🎯 Possíveis Compatibilidades' }
                },
                scales: {
                    y: { beginAtZero: true, max: 100, title: { display: true, text: 'Compatibilidade (%)' } }
                }
            }
        });
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = "14px Poppins";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText("Nenhuma compatibilidade encontrada ainda", 50, 100);
    }
}

// ========== QR CODE FUNCTIONS ==========
function gerarQRCode(objetoId, nome, tipo) {
    const container = document.getElementById(`qr-${objetoId}`);
    const objeto = objetos.find(obj => obj.id == objetoId);
    
    if (!objeto) {
        mostrarToast("❌ Objeto não encontrado!", "error");
        return;
    }
    
    if (container.innerHTML !== "") {
        container.style.animation = "pulse 0.5s ease";
        setTimeout(() => { container.style.animation = ""; }, 500);
        container.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }
    
    const dadosQR = JSON.stringify({
        id: objeto.id,
        nome: objeto.nome,
        tipo: objeto.tipo,
        cor: objeto.cor,
        local: objeto.local,
        data: objeto.data,
        descricao: objeto.descricao
    });
    
    container.innerHTML = "";
    const qrDiv = document.createElement("div");
    qrDiv.id = `qrcode-${objetoId}`;
    container.appendChild(qrDiv);
    
    try {
        new QRCode(qrDiv, {
            text: dadosQR,
            width: 150,
            height: 150,
            colorDark: "#0f172a",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        
        const legenda = document.createElement("p");
        legenda.style.fontSize = "12px";
        legenda.style.marginTop = "10px";
        legenda.style.color = "#64748b";
        legenda.innerHTML = `<i class="fa-solid fa-qrcode"></i> Escaneie para ver detalhes`;
        container.appendChild(legenda);
        
        mostrarToast("✅ QR Code gerado com sucesso!", "success");
    } catch (error) {
        container.innerHTML = `<div style="color: red; font-size: 12px;">Erro ao gerar QR Code</div>`;
        mostrarToast("❌ Erro ao gerar QR Code", "error");
    }
}

function compartilharObjeto(objetoId, nome, tipo) {
    const objeto = objetos.find(obj => obj.id == objetoId);
    if (!objeto) return;
    
    const texto = `🔍 SmartFound - Sistema de Achados e Perdidos\n\n📦 Objeto: ${objeto.nome}\n🏷️ Tipo: ${objeto.tipo}\n🎨 Cor: ${objeto.cor}\n📍 Local: ${objeto.local}\n📅 Data: ${objeto.data}\n📝 Descrição: ${objeto.descricao || "Sem descrição"}\n\n💡 Ajude a encontrar o dono! Compartilhe esta informação.`;
    
    if (navigator.share) {
        navigator.share({ title: `SmartFound - ${objeto.nome}`, text: texto }).catch(() => {
            navigator.clipboard.writeText(texto);
            mostrarToast("📋 Informações copiadas!", "success");
        });
    } else {
        navigator.clipboard.writeText(texto);
        mostrarToast("📋 Informações copiadas para a área de transferência!", "success");
    }
}

function enviarWhatsApp(objetoId, nome, tipo) {
    const objeto = objetos.find(obj => obj.id == objetoId);
    if (!objeto) return;
    
    const texto = `🔍 *SmartFound*%0A%0A📦 *Objeto:* ${objeto.nome}%0A🏷️ *Tipo:* ${objeto.tipo}%0A🎨 *Cor:* ${objeto.cor}%0A📍 *Local:* ${objeto.local}%0A📅 *Data:* ${objeto.data}%0A📝 *Descrição:* ${objeto.descricao || "Sem descrição"}%0A%0A💡 Ajude a encontrar o dono!`;
    window.open(`https://wa.me/?text=${texto}`, "_blank");
}

function excluirObjeto(id) {
    if (confirm("Tem certeza que deseja excluir este objeto?")) {
        objetos = objetos.filter(obj => obj.id != id);
        localStorage.setItem("objetos", JSON.stringify(objetos));
        filtrarObjetos();
        analisarIA();
        mostrarToast("🗑️ Objeto excluído com sucesso!", "success");
    }
}

// ========== EXPORTAÇÃO ==========
function exportarExcel() {
    let csvContent = "Tipo,Nome,Cor,Local,Data,Descrição\n";
    objetos.forEach(obj => {
        csvContent += `"${obj.tipo}","${obj.nome}","${obj.cor}","${obj.local}","${obj.data}","${obj.descricao || ''}"\n`;
    });
    
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "smartfound_objetos.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    mostrarToast("📊 Relatório exportado com sucesso!", "success");
}

function exportarPDF() {
    const win = window.open();
    win.document.write(`
        <html>
        <head>
            <title>SmartFound - Relatório</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h1 { color: #0ea5e9; }
                .objeto { border: 1px solid #ccc; margin: 10px 0; padding: 10px; border-radius: 10px; }
                img { max-width: 200px; }
            </style>
        </head>
        <body>
            <h1>SmartFound - Relatório de Objetos</h1>
            <p>Data: ${new Date().toLocaleDateString('pt-BR')}</p>
            <p>Total de objetos: ${objetos.length}</p>
            <hr>
            ${document.getElementById("listaObjetos").innerHTML}
        </body>
        </html>
    `);
    win.document.close();
    win.print();
}

// ========== EVENTOS DOS FILTROS ==========
document.getElementById("buscaInput")?.addEventListener("input", filtrarObjetos);
document.getElementById("filtroTipo")?.addEventListener("change", filtrarObjetos);
document.getElementById("filtroCor")?.addEventListener("change", filtrarObjetos);
document.getElementById("limparFiltros")?.addEventListener("click", () => {
    if (document.getElementById("buscaInput")) document.getElementById("buscaInput").value = "";
    if (document.getElementById("filtroTipo")) document.getElementById("filtroTipo").value = "todos";
    if (document.getElementById("filtroCor")) document.getElementById("filtroCor").value = "";
    filtrarObjetos();
});

document.getElementById("btnExportarExcel")?.addEventListener("click", exportarExcel);
document.getElementById("btnExportarPDF")?.addEventListener("click", exportarPDF);

// ========== CONTATO ==========
document.getElementById("formContato")?.addEventListener("submit", (e) => {
    e.preventDefault();
    mostrarToast("📧 Mensagem enviada com sucesso! Entraremos em contato em breve.", "success");
    e.target.reset();
});

// ========== MODO ESCURO/CLARO ==========
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});

// ========== VERIFICAÇÃO DE LOGIN ==========
const usuarioLogado = localStorage.getItem("usuarioLogado");
if (!usuarioLogado && !window.location.href.includes("login.html")) {
    window.location.href = "login.html";
}

// Botão Logout
const botaoLogout = document.createElement("button");
botaoLogout.innerText = "🚪 Sair";
botaoLogout.classList.add("logout-btn");
document.body.appendChild(botaoLogout);
botaoLogout.addEventListener("click", () => {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
});

// ========== INICIALIZAÇÃO ==========
filtrarObjetos();
analisarIA();