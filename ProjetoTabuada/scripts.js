const formularioDaOperacao = document.querySelector("#formulario-da-operacao");
const numeroInput = document.querySelector("#number");
const numeroMultiplicador = document.querySelector("#multiplicador");

const tituloDoNumeroMultiplicado = document.querySelector("#titulo-do-numero-multiplicado span");

const operacoesDeMultiplicacao = document.querySelector("#operacoes-de-multiplicacao");

const criarTabela = (numero, multiplicador) => {

    operacoesDeMultiplicacao.innerHTML = "";

    for(i = 1; i <= multiplicador; i++) {

        const resultado = numero * i;

        console.log(resultado);

        const template = `<div class="linha">
        <div class="operacoes">${numero} X ${i} =
        </div>
        <div class"resultado">${resultado}</div>
        </div>`;

        const parser = new DOMParser();
        
        const htmlTemplate = parser.parseFromString(template, "text/html");

        const linha = htmlTemplate.querySelector(".linha");

        operacoesDeMultiplicacao.appendChild(linha);
        
    };

    tituloDoNumeroMultiplicado.innerText = numero;

};




formularioDaOperacao.addEventListener("submit", (e) => {

    e.preventDefault();

    const multiplicacaoDoNumero = +numeroInput.value;
    const multiplicarAte = +numeroMultiplicador.value;

    if(!multiplicacaoDoNumero || !multiplicarAte) return;

    criarTabela(multiplicacaoDoNumero, multiplicarAte);
    

});