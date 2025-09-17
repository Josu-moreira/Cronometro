
const cronometro = document.getElementById("cronometro");
const iniciar = document.getElementById("iniciar");
const continuar = document.getElementById("continuar");
const resetar = document.getElementById("resetar");
const parar = document.getElementById("parar");
const horasInput = document.getElementById("horasInput");
const minutosInput = document.getElementById("minutosInput");
const segundosInput = document.getElementById("segundosInput");
const inputsDiv = document.getElementById("inputs");
let contagem;
let horas, minutos, segundos;

function cronometroOutput() {
    cronometro.textContent =
        `${String(horas).padStart(2, "0")} : ${String(minutos).padStart(2, "0")} : ${String(segundos).padStart(2, "0")}`
};

function iniciarContagem() {
    clearInterval(contagem);
    contagem = setInterval(() => {
        if (segundos > 0) {
            segundos--;
        } else if (minutos > 0) {
            segundos = 59;
            minutos--;
        } else if (horas > 0) {
            segundos = 59;
            minutos = 59;
            horas--;
        } else {
            clearInterval(contagem);
            cronometro.textContent = "seu tempo acabou";
            return;
        };
        cronometroOutput()
    }, 1000);
};

//Botão iniciar
iniciar.addEventListener('click', () => {
    horas = parseInt(horasInput.value) || 0;
    minutos = parseInt(minutosInput.value) || 0;
    segundos = parseInt(segundosInput.value) || 0;

    cronometroOutput();
    iniciarContagem();


    inputsDiv.style.display = 'none';
    parar.style.display = 'flex';
    resetar.style.display = 'flex';
    iniciar.style.display = 'none';
    continuar.style.display = 'none';
    cronometro.style.display = 'flex';
});

//Botão parar
parar.addEventListener('click', () => {
    clearInterval(contagem);
    continuar.style.display = 'block';
    parar.style.display = 'none';
});


//Botão continuar
continuar.addEventListener('click', () => {
    iniciarContagem();
    parar.style.display = 'block';
    continuar.style.display = 'none';
});

//Botão de Reset
resetar.addEventListener('click', () => {
    clearInterval(contagem);
    cronometro.textContent = "";
    horasInput.value = "";
    minutosInput.value = "";
    segundosInput.value = "";
    inputsDiv.style.display = 'inline-block';
    parar.style.display = 'none';
    iniciar.style.display = 'block';
    resetar.style.display = 'none';
    continuar.style.display = 'none';
    cronometro.style.display = 'none';

});