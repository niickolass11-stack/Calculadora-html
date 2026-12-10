// Variaveis

const formularioDaSoma = document.querySelector("#formulario-da-soma");
const formularioSubtracao = document.querySelector("#formulario-subtracao");
const formularioMultiplicacao = document.querySelector("#formulario-multiplicacao");
const formularioDivisao = document.querySelector("#formulario-divisao");

const numeroX = document.querySelector("#numero");
const numeroY = document.querySelector("#outro-numero");

const tituloResultado = document.querySelector(".resultado span");

// Funçoes

const soma = (primeiroNumero, segundoNumero) => {

    const resultado = primeiroNumero + segundoNumero;
    
    tituloResultado.innerText = resultado;

};

const subtracao = (primeiroNumero, segundoNumero) => {

    const resultado = primeiroNumero - segundoNumero;

    tituloResultado.innerText = resultado;
};

const multiplicacao = (primeiroNumero, segundoNumero) => {

    const resultado = primeiroNumero * segundoNumero;

    tituloResultado.innerText = resultado;
};

const divisao = (primeiroNumero, segundoNumero) => {

    if(primeiroNumero === 0 || segundoNumero === 0) {

        alert("Operacão inválida");
        
    }else {

        const resultado = primeiroNumero / segundoNumero;

        tituloResultado.innerText = resultado;
    }
};

// Eventos

formularioDaSoma.addEventListener("submit", (e) => {

   e.preventDefault();

    const numeroRecebido = +numeroX.value;
    const outroNumeroRecebido = +numeroY.value;

    if(!numeroRecebido || !outroNumeroRecebido) return;

    soma(numeroRecebido, outroNumeroRecebido);
});

formularioSubtracao.addEventListener("submit", (e) => {

    e.preventDefault();

    const numeroRecebido = +numeroX.value;
    const outroNumeroRecebido = +numeroY.value;

    if(!numeroRecebido || !outroNumeroRecebido) return;

    subtracao(numeroRecebido, outroNumeroRecebido);

});

formularioMultiplicacao.addEventListener("submit", (e) => {

    e.preventDefault();

    const numeroRecebido = +numeroX.value;
    const outroNumeroRecebido = +numeroY.value;

    if(!numeroRecebido || !outroNumeroRecebido) return;

    multiplicacao(numeroRecebido, outroNumeroRecebido);
});

formularioDivisao.addEventListener("submit", (e) => {

    e.preventDefault();

    const numeroRecebido = +numeroX.value;
    const outroNumeroRecebido = +numeroY.value;

    divisao(numeroRecebido, outroNumeroRecebido);
});