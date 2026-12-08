// data atual
// Aqui o google salvou pq não tava sabendo fazer não...
const hoje = new Date();
const dataHoje = document.querySelector('#dataHoje');

const diaSemana = hoje.toLocaleDateString('pt-BR', { weekday: 'long' });
const dia = hoje.getDate();
const mes = hoje.toLocaleDateString('pt-BR', { month: 'long' });

const maiuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

dataHoje.textContent = `${maiuscula(diaSemana)}, ${dia} de ${maiuscula(mes)}`;


// modo privacidade do saldo
const btnSaldo = document.querySelector('#btn-saldo');
const saldoConta = document.querySelector('#saldoConta');
const olhoSaldo = document.querySelector('#olhoSaldo');

btnSaldo.addEventListener('click', () =>{
    
    olhoSaldo.classList.toggle('fa-eye-slash');
    saldoConta.classList.toggle('blur-md');
    saldoConta.classList.toggle('select-none');
    
})

// modo privacidade da fatura
const btnFatura = document.querySelector('#btnFatura');
const valorFatura = document.querySelector('#valorFatura');
const olhoFatura = document.querySelector('#olhoFatura');

btnFatura.addEventListener('click', () =>{
    
    olhoFatura.classList.toggle('fa-eye-slash');
    valorFatura.classList.toggle('blur-sm');
    valorFatura.classList.toggle('select-none');
    
})


// Só pra ver se o botão funciona
const btnSearch = document.querySelector('#btnSearch');
let inputPesquisa = document.querySelector('#inputPesquisa');


btnSearch.addEventListener('click', () => {

    let valor = inputPesquisa.value;

    if(valor !== ""){
        alert('Imagina que deu certo e ficou a coisa mais linda.')

    }
    else{
        alert('É necessário digitar algo para pesquisar.');
    }
    inputPesquisa.value = '';

})

// Colapsar menu lateral
const btnColapsar = document.querySelector('#btnColapsar');

btnColapsar.addEventListener('click', () => {
alert('Ei professor, não vale tirar ponto, não ensinaram essa parte ainda...')


})