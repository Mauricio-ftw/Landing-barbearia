const carrosseis = document.querySelectorAll(".carrossel-servico");

carrosseis.forEach(function(carrossel){

    const imagens = carrossel.querySelectorAll("img");
    const anterior = carrossel.querySelector(".anterior");
    const proximo =carrossel.querySelector(".proximo");

    let imagemAtual = 0;
    let inicioToque = 0;
    let fimToque = 0;

    //Indicadores das fotos
    const indicadores = document.createElement("div");
    indicadores.classList.add("indicadores-fotos");

    imagens.forEach(function(imagem, indice){
        imagem.style.display = indice === 0 ? "block" : "none";

        const ponto = document.createElement("span");
        ponto.classList.add("ponto-foto");

        if (indice === 0){
            ponto.classList.add("ativo");
        }
        indicadores.appendChild(ponto);
});
carrossel.appendChild(indicadores);

const pontos = indicadores.querySelectorAll(".ponto-foto");

function trocarImagem(direcao){

    if(imagens.length <= 1)return;

    imagens[imagemAtual].style.display = "none";
    pontos[imagemAtual].classList.remove("ativo");

    imagemAtual += direcao;

    if (imagemAtual >= imagens.length){
        imagemAtual = 0;
    }

    if (imagemAtual < 0){
        imagemAtual = imagens.length - 1;
    }

    imagens[imagemAtual].style.display = "block";
    pontos[imagemAtual].classList.add("ativo");
}
//Navegação pelas setas
    if (proximo){
        proximo.addEventListener("click", function(){
            trocarImagem(1);
        });
    }

    if (anterior){
        anterior.addEventListener("click", function(){
            trocarImagem(-1);
        });
}

//Detectar gesto de deslizar no celular
carrossel.addEventListener("touchstart", function(event){
    inicioToque = event.changedTouches[0].screenX;
}, {passive: true});

carrossel.addEventListener("touchend", function(event){
    fimToque = event.changedTouches[0].screenX;

    const distancia = fimToque - inicioToque;

    if (Math.abs(distancia) > 50){
        trocarImagem(distancia < 0? 1 : -1);
    }

}, {passive:true});

//Troca automática

    if(imagens.length > 1){
        setInterval(function(){
            trocarImagem(1);
        }, 4000);
    }
});

const containerServicos = document.querySelector(".servicos-container");

const setaAnterior = document.querySelector(".anterior-servicos");
const setaProxima = document.querySelector(".proximo-servicos");

function atualizarSetas() {
    const chegouAoInicio = containerServicos.scrollLeft <= 5;

    const chegouAoFinal =
        containerServicos.scrollLeft + containerServicos.clientWidth >=
        containerServicos.scrollWidth - 5;

    setaAnterior.disabled = chegouAoInicio;
    setaProxima.disabled = chegouAoFinal;
}

    setaProxima.addEventListener("click", () => {
    containerServicos.scrollBy({
        left: containerServicos.clientWidth,
        behavior: "smooth"
    });

    setTimeout(atualizarSetas, 500);
});

    setaAnterior.addEventListener("click", () => {
    containerServicos.scrollBy({
        left: -containerServicos.clientWidth,
        behavior: "smooth"
    });

    setTimeout(atualizarSetas, 500);
});

containerServicos.addEventListener("scroll", atualizarSetas);

window.addEventListener("resize", atualizarSetas);

atualizarSetas();
