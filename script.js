const senha = document.getElementById("senha");
const gerar = document.getElementById("gerar");
const copiar = document.getElementById("copiar");
const tamanho = document.getElementById("tamanho");
const valor = document.getElementById("valorTamanho");

const maiusculas = document.getElementById("maiusculas");
const minusculas = document.getElementById("minusculas");
const numeros = document.getElementById("numeros");
const simbolos = document.getElementById("simbolos");

const forca = document.getElementById("forca");
const dicas = document.getElementById("dicas");

valor.innerText = tamanho.value;

tamanho.oninput = ()=>{
    valor.innerText = tamanho.value;
}

function gerarSenha(){

    let chars = "";

    if(maiusculas.checked)
        chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(minusculas.checked)
        chars += "abcdefghijklmnopqrstuvwxyz";

    if(numeros.checked)
        chars += "0123456789";

    if(simbolos.checked)
        chars += "!@#$%&*()_-+=<>?/{}[]";

    if(chars==""){
        alert("Escolha pelo menos uma opção.");
        return;
    }

    let pass="";

    for(let i=0;i<tamanho.value;i++){
        pass += chars.charAt(Math.floor(Math.random()*chars.length));
    }

    senha.value = pass;

    analisar(pass);
}

function analisar(pass){

    let pontos=0;
    let falta=[];

    if(pass.length>=12){
        pontos++;
    }else{
        falta.push("usar pelo menos 12 caracteres");
    }

    if(/[A-Z]/.test(pass)){
        pontos++;
    }else{
        falta.push("letras maiúsculas");
    }

    if(/[a-z]/.test(pass)){
        pontos++;
    }else{
        falta.push("letras minúsculas");
    }

    if(/[0-9]/.test(pass)){
        pontos++;
    }else{
        falta.push("números");
    }

    if(/[!@#$%&*()_\-+=<>?/{}\[\]]/.test(pass)){
        pontos++;
    }else{
        falta.push("símbolos");
    }

    if(pontos<=2){
        forca.style.color="red";
        forca.innerHTML="🔴 Senha Fraca";
    }
    else if(pontos==3 || pontos==4){
        forca.style.color="orange";
        forca.innerHTML="🟠 Senha Média";
    }
    else{
        forca.style.color="green";
        forca.innerHTML="🟢 Senha Forte";
    }

    if(falta.length>0){
        dicas.innerHTML="<b>Para melhorar:</b><br>• "+falta.join("<br>• ");
    }else{
        dicas.innerHTML="✅ Excelente senha!";
    }

}

gerar.onclick = gerarSenha;

copiar.onclick = ()=>{

    navigator.clipboard.writeText(senha.value);

    alert("Senha copiada!");

}

gerarSenha();