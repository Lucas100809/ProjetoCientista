// BOTÕES

const btnPerdido = document.getElementById("btnPerdido");
const btnEncontrado = document.getElementById("btnEncontrado");


// TELAS

const telaPerdido = document.getElementById("telaPerdido");
const telaEncontrado = document.getElementById("telaEncontrado");


// LISTA

const listaObjetos = document.getElementById("listaObjetos");


// IA

const mensagemIA = document.getElementById("mensagemIA");


// OBJETOS

let objetos = [];


// ABRIR TELAS

btnPerdido.addEventListener("click", () => {

    telaPerdido.style.display = "block";
    telaEncontrado.style.display = "none";

});

btnEncontrado.addEventListener("click", () => {

    telaEncontrado.style.display = "block";
    telaPerdido.style.display = "none";

});


// FORMULÁRIO PERDIDO

const formPerdido = document.getElementById("formPerdido");

formPerdido.addEventListener("submit", (e) => {

    e.preventDefault();

    const nome = document.getElementById("nomeObjeto").value;
    const cor = document.getElementById("corObjeto").value;
    const local = document.getElementById("localObjeto").value;
    const descricao = document.getElementById("descricaoObjeto").value;

    const imagemInput = document.getElementById("imagemObjeto");

    let imagem = "https://placehold.co/600x400";

    if(imagemInput.files[0]){
        imagem = URL.createObjectURL(imagemInput.files[0]);
    }

    objetos.push({
        tipo: "Perdido",
        nome,
        cor,
        local,
        descricao,
        imagem
    });

    renderizarObjetos();

    formPerdido.reset();

});


// FORMULÁRIO ENCONTRADO

const formEncontrado = document.getElementById("formEncontrado");

formEncontrado.addEventListener("submit", (e) => {

    e.preventDefault();

    const nome = document.getElementById("nomeEncontrado").value;
    const cor = document.getElementById("corEncontrado").value;
    const local = document.getElementById("localEncontrado").value;
    const descricao = document.getElementById("descricaoEncontrado").value;

    objetos.push({
        tipo: "Encontrado",
        nome,
        cor,
        local,
        descricao,
        imagem: "https://placehold.co/600x400"
    });

    renderizarObjetos();

    formEncontrado.reset();

});


// IA

function analisarIA(){

    let encontrou = false;

    for(let i = 0; i < objetos.length; i++){

        for(let j = 0; j < objetos.length; j++){

            if(
                i !== j &&
                objetos[i].nome.toLowerCase() === objetos[j].nome.toLowerCase()
            ){

                encontrou = true;

                mensagemIA.innerHTML = `
                    🤖 Possível correspondência encontrada entre objetos cadastrados!
                `;
            }

        }

    }

    if(!encontrou){

        mensagemIA.innerHTML = `
            🤖 Nenhuma correspondência encontrada no momento.
        `;
    }

}


// RENDERIZAR

function renderizarObjetos(){

    listaObjetos.innerHTML = "";

    objetos.forEach((objeto, index) => {

        let alertaIA = "";

        objetos.forEach((comparar) => {

            if(
                objeto !== comparar &&
                objeto.nome.toLowerCase() === comparar.nome.toLowerCase()
            ){

                alertaIA = `
                    <div class="ia-alerta">
                        🤖 IA encontrou possível compatibilidade.
                    </div>
                `;
            }

        });

        listaObjetos.innerHTML += `
        
            <div class="objeto">

                <img src="${objeto.imagem}">

                <div class="objeto-info">

                    <span class="tipo ${objeto.tipo === 'Encontrado' ? 'encontrado' : ''}">
                        ${objeto.tipo}
                    </span>

                    <h3>${objeto.nome}</h3>

                    <p><strong>Cor:</strong> ${objeto.cor}</p>

                    <p><strong>Local:</strong> ${objeto.local}</p>

                    <p>${objeto.descricao}</p>

                    ${alertaIA}

                </div>

                <button class="excluir" onclick="excluirObjeto(${index})">
                    Excluir
                </button>

            </div>
        
        `;

    });

    analisarIA();

}


// EXCLUIR

function excluirObjeto(index){

    objetos.splice(index, 1);

    renderizarObjetos();

}


// CONTATO

const formContato = document.getElementById("formContato");

formContato.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Mensagem enviada com sucesso!");

    formContato.reset();

});