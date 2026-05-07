const barra = document.getElementById("forca");
const nivel = document.getElementById("nivel");
const botao = document.getElementById("arremessar");
const bolinha = document.getElementById("bolinha");

let forca = 0;
let aumentando = true;
let jogou = false;

/* anima barra */
setInterval(() => {

  if(jogou) return;

  if(aumentando){

    forca += 2;

    if(forca >= 100){
      aumentando = false;
    }

  }else{

    forca -= 2;

    if(forca <= 0){
      aumentando = true;
    }
  }

  barra.style.width = forca + "%";

  /* níveis */
  if(forca < 35){
    nivel.innerHTML = "Nível: Fraco";
  }
  else if(forca < 70){
    nivel.innerHTML = "Nível: Médio";
  }
  else{
    nivel.innerHTML = "Nível: Forte";
  }

},20);


/* arremesso */
botao.addEventListener("click", ()=>{

  if(jogou) return;

  jogou = true;

  let posX = 120;
  let posY = 145;

  let velocidadeX = forca / 5;
  let velocidadeY = forca / 4;

  const animacao = setInterval(()=>{

    posX += velocidadeX;
    posY += velocidadeY;

    velocidadeY -= 0.4;

    bolinha.style.left = posX + "px";
    bolinha.style.bottom = posY + "px";

    /* acertou */
    if(posX >= window.innerWidth - 220 && posY <= 260){

      clearInterval(animacao);

      alert("🎉 Você acertou!");

    }

    /* caiu */
    if(posY <= 120){

      clearInterval(animacao);

      alert("😅 Errou!");

    }

  },20);

});