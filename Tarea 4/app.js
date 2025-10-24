// Esperamos a que todo el contenido del DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- Ejercicio 1: Cambiar contenido dinámicamente
    const btnEj1 = document.getElementById('btn-ej1');
    const parrafoEj1 = document.getElementById('parrafo-ej1');

    btnEj1.addEventListener('click', () => {
        parrafoEj1.textContent = "Texto cambiado con JavaScript"; // Cambiamos el texto del párrafo
    });

    // --- Ejercicio 2: Agregar elementos a una lista
    const btnEj2 = document.getElementById('btn-ej2');
    const inputEj2 = document.getElementById('input-ej2');
    const listaEj2 = document.getElementById('lista-ej2');

    btnEj2.addEventListener('click', () => {
        const textoInput = inputEj2.value; // Obtenemos el texto del input 

        // Verificamos que no esté vacío
        if (textoInput.trim() !== '') {
            const nuevoLi = document.createElement('li'); // Creamos un <li>
            nuevoLi.textContent = textoInput; // Le ponemos el texto 
            listaEj2.appendChild(nuevoLi); // Lo agregamos a la <ul> 
            
            // Limpiamos el input después de agregar
            inputEj2.value = '';
        }
    });

    /// --- Ejercicio 3: Mostrar/Ocultar contenido ---
const btnEj3 = document.getElementById('btn-ej3');
const divEj3 = document.getElementById('div-ej3');

btnEj3.addEventListener('click', () => {
    // Comprobamos el estilo 'display' del elemento
    if (divEj3.style.display === 'none') {
        // Si está oculto ('none'), lo mostramos ('block')
        divEj3.style.display = 'block';
    } else {
        // Si está visible (o no tiene estilo 'display' en línea), lo ocultamos
        divEj3.style.display = 'none';
    }
});
    // --- Ejercicio 4: Cambiar estilos con JavaScript
    const btnEj4 = document.getElementById('btn-ej4');
    const parrafoEj4 = document.getElementById('parrafo-ej4');
    
    // Array con los colores que deben alternar
    const colores = ['red', 'green', 'blue'];
    let indiceColor = 0; // Variable para saber en qué color estamos

    btnEj4.addEventListener('click', () => {
        // Asignamos el color actual
        parrafoEj4.style.color = colores[indiceColor];
        
        // Calculamos el siguiente índice
        // (indiceColor + 1) % 3 -> (0+1)%3=1, (1+1)%3=2, (2+1)%3=0
        indiceColor = (indiceColor + 1) % colores.length;
    });

    // --- Ejercicio 5: Contador de clics
    const btnEj5 = document.getElementById('btn-ej5');
    const contadorEj5 = document.getElementById('contador-ej5');
    let clics = 0; // Variable para llevar la cuenta

    btnEj5.addEventListener('click', () => {
        clics++; // Incrementamos el contador
        contadorEj5.textContent = clics; // Actualizamos el texto en pantalla 
    });

    // --- Ejercicio 6: Formulario básico con validación
    const formEj6 = document.getElementById('form-ej6');
    const inputNombre = document.getElementById('nombre-ej6');
    const mensajeEj6 = document.getElementById('mensaje-ej6');

    formEj6.addEventListener('submit', (evento) => {
        // Prevenimos que la página se recargue (comportamiento por defecto del formulario)
        evento.preventDefault(); 

        const nombre = inputNombre.value;

        // Verificamos si el campo está vacío (quitando espacios en blanco) 
        if (nombre.trim() === '') {
            mensajeEj6.textContent = "El campo no puede estar vacío"; 
            mensajeEj6.className = 'error'; // Aplicamos la clase CSS 'error' (rojo) 
        } else {
            // Si tiene contenido [cite: 28]
            mensajeEj6.textContent = "Formulario enviado correctamente";
            mensajeEj6.className = 'exito'; // Aplicamos la clase CSS 'exito' (verde)
        }
    });

});