let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora del Desafio';

function botonConsole(){
    console.log('El botón fue clicado');
}

function botonPrompt(){
    let nombreCiudad = prompt('Indica una ciudad de Brasil');
    alert("Estuve en " + nombreCiudad + " y me acordé de ti");
}

function botonAlert(){
    alert("Yo amo JS");
}
function botonSuma(){
    let numero1 = Number(prompt('Indica un número'));
    let numero2 = Number(prompt('Indica otro número'));
    let resultado = numero1 + numero2;
    alert("El resultado de la suma es: " + resultado);
}