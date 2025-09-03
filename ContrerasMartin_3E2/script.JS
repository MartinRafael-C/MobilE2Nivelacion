document.addEventListener("DOMContentLoaded", function(){

    let usuario   = prompt("Hola, Ingresa tu Nombre")
    alert("Hola "+usuario+"✨")
    document.getElementById("saludo-personalizado").textContent= ("Hola "+usuario+" ✨")
    
    
    // Ejercicio 2: Contador Simple

    let cont =0;
    const boton = document.getElementById("boton-incrementar")
    const contador = document.getElementById("contador")
    boton.addEventListener("click", function(){
    
        cont++;
        
        contador.textContent = cont;
    });

    // Ejercicio 3: Cambiador de Fondo


let rojo =document.getElementById("btn-rojo")
let verde=document.getElementById("btn-verde")
let azul=document.getElementById("btn-azul")
const body = document.body;
azul.addEventListener("click", function(){

body.style.backgroundColor = "blue";
})
verde.addEventListener("click", function(){

    body.style.backgroundColor = "green";
    })
    rojo.addEventListener("click", function(){

        body.style.backgroundColor = "red";
        })
})

// Ejercicio 4: Lista de Tareas Simple. YA

let tareas = [];
let boton = document.getElementById("agregar-tarea");
let lista = document.getElementById("lista-tareas");
boton.addEventListener("click", function () {
    const nuevaTarea = prompt("Ingresa el nombre de tu tarea:");

    if (nuevaTarea !== null && nuevaTarea !== "") {
        tareas.push(nuevaTarea.trim());
        dibujarLista();
    } else {
        alert("No ingresaste una tarea válida.");
    }
});

function dibujarLista() {
    lista.innerHTML = "";

    tareas.forEach(function (tarea) {
        const li = document.createElement("li");
        li.textContent = tarea;
        lista.appendChild(li);
    });
}

// Ejercicio 5: Calculadora Básica (Suma)

let botonSumar = document.getElementById("realizar-suma");
let resultado = document.getElementById("resultado-suma");

botonSumar.addEventListener("click",function(){

let num1= prompt("Ingresa el primer numero");
let num2= prompt("Ingresa el segundo numero");

num1=parseInt(num1);
num2=parseInt(num2);
let suma = num1+num2;
resultado.textContent= "Resultado " + suma;
});


// Ejercicio 6: Nombres Completos de Usuarios
const usuariosData = [
    { id: 1, nombre: "Juan", apellido: "Pérez" },
    { id: 2, nombre: "María", apellido: "Gómez" },
    { id: 3, nombre: "Carlos", apellido: "Ruiz" },
    { id: 4, nombre: "Laura", apellido: "Díaz" }
];

let botonGenerarN= document.getElementById("generar-nombres");
let listaNombres = document.getElementById("lista-nombres");

botonGenerarN.addEventListener("click", function(){

const nombCompl = usuariosData.map(function(usuario){
    return usuario.nombre + " "+ usuario.apellido
});

console.log(listaNombres);
listaNombres.innerHTML="";

nombCompl.forEach(function(nombre){

    const li=document.createElement("li");
    li.textContent=nombre;
    listaNombres.appendChild(li);
});
});



//Ejercicio 7    
const listaDeTareas = [
    { id: 1, descripcion: "Comprar víveres", completada: false, urgente: true },
    { id: 2, descripcion: "Responder correos", completada: true, urgente: false },
    { id: 3, descripcion: "Terminar informe", completada: false, urgente: true },
    { id: 4, descripcion: "Llamar al banco", completada: false, urgente: false },
    { id: 5, descripcion: "Planificar reunión", completada: true, urgente: true },
    { id: 6, descripcion: "Pagar facturas", completada: false, urgente: true }
];

const botonMostrar = document.getElementById("mostrar-tareas-urgentes");
const listaUr = document.getElementById("lista-tareas-urgentes");

botonMostrar.addEventListener("click", function() {

    const tareasUrgentes = listaDeTareas.filter(function(tarea) {
        return tarea.completada === false && tarea.urgente === true;
    });

    console.log(tareasUrgentes);

    listaUr.innerHTML = "";

    tareasUrgentes.forEach(function(tarea) {
        const li = document.createElement("li");
        li.textContent = tarea.descripcion;
        listaUr.appendChild(li);
    });

});

