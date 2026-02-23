const texto = document.getElementById("texto")
const botao = document.getElementById("botao")
const senha = "2010"

botao.addEventListener("click",()=>{
    const cupom = document.getElementById("cupom").value.trim().toUpperCase()

    if (cupom==senha){

        texto.textContent="Você ganhou 10% desconto em sua compra"
        botao.textContent="resgatado"
    }else{
          texto.textContent="cupom inválido"
    }
  
  
});