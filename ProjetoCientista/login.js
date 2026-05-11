const formLogin = document.getElementById("formLogin");
const formCadastro = document.getElementById("formCadastro");
const btnTrocar = document.getElementById("btnTrocar");
const textoTroca = document.getElementById("textoTroca");
const tituloForm = document.getElementById("tituloForm");

let modoCadastro = false;

btnTrocar.addEventListener("click", (e) => {
    e.preventDefault();
    modoCadastro = !modoCadastro;
    if(modoCadastro){
        formLogin.style.display = "none";
        formCadastro.style.display = "flex";
        tituloForm.innerText = "Criar Conta";
        textoTroca.innerText = "Já possui conta?";
        btnTrocar.innerText = "Entrar";
    }else{
        formLogin.style.display = "flex";
        formCadastro.style.display = "none";
        tituloForm.innerText = "Entrar";
        textoTroca.innerText = "Não possui conta?";
        btnTrocar.innerText = "Criar conta";
    }
});

formCadastro.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("cadastroNome").value;
    const email = document.getElementById("cadastroEmail").value;
    const senha = document.getElementById("cadastroSenha").value;
    localStorage.setItem("usuario", JSON.stringify({ nome, email, senha }));
    alert("✅ Conta criada com sucesso! Agora faça login.");
    formCadastro.reset();
    modoCadastro = true;
    btnTrocar.click();
});

formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const senha = document.getElementById("loginSenha").value;
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if(!usuario){
        alert("❌ Nenhuma conta cadastrada! Crie uma conta primeiro.");
        return;
    }
    if(email === usuario.email && senha === usuario.senha){
        localStorage.setItem("usuarioLogado", true);
        localStorage.setItem("usuarioNome", usuario.nome);
        localStorage.setItem("usuarioEmail", usuario.email);
        alert(`🎉 Bem-vindo(a), ${usuario.nome}!`);
        window.location.href = "index.html";
    }else{
        alert("❌ E-mail ou senha incorretos!");
    }
});