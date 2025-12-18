const display = document.getElementById("display");

function adicionar(valor) {
    console.log("clicou:", valor);

    if (display.value === "0") {
        display.value = valor;
    } else {
        display.value += valor;
    }
}

function limpar() {
    display.value = "0";
}

function calcular() {
    display.value = eval(display.value);
}
