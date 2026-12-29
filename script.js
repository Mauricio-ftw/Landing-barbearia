
const carrosseis = document.querySelectorAll(".carrossel-servico");

carrosseis.forEach(function(carrossel) {

    const imagens = carrossel.querySelectorAll("img");
    const anterior = carrossel.querySelector(".anterior");
    const proximo = carrossel.querySelector(".proximo");

    let imagemAtual = 0;

    // Exibe somente a primeira imagem
    imagens.forEach(function(imagem, indice) {
        imagem.style.display = indice === 0 ? "block" : "none";
    });

    function trocarImagem(direcao) {

        imagens[imagemAtual].style.display = "none";

        imagemAtual += direcao;

        if (imagemAtual >= imagens.length) {
            imagemAtual = 0;
        }

        if (imagemAtual < 0) {
            imagemAtual = imagens.length - 1;
        }

        imagens[imagemAtual].style.display = "block";
    }

    // Navegação pelas setas
    proximo.addEventListener("click", function() {
        trocarImagem(1);
    });

    anterior.addEventListener("click", function() {
        trocarImagem(-1);
    });

    // Troca automática
    if (imagens.length > 1) {
        setInterval(function() {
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
