// Arreglo para las tareas
let tareas = [];

// Variables del formulario
const form = document.getElementById('formulario');
const input = document.getElementById('tarea');
const boton = document.getElementById('boton');
const lista = document.getElementById('lista');

boton.addEventListener("click", (e) =>{
    e.preventDefault();

    // Crear una nueva tarea 
    let nuevaTarea = {
        Titulo: input.value,
        fecha: new Date().toLocaleDateString(),
        completado: false
    }

    if(input.value === ""){
        return;
    }

    // Agrega la nueva tarea al arreglo de tareas
    tareas.push(nuevaTarea);
    lista.innerHTML = "";

    // Agregar la tarea a una lista manejada por el DOM
    tareas.forEach((tarea) =>{
        // Creamos un elemento li 
        const li = document.createElement('li');
        
        // Crear un span para el texto de la tarea
        const textoTarea = document.createElement('span');
        textoTarea.innerText = `${tarea.Titulo} - ${tarea.fecha}`;
        li.appendChild(textoTarea);

        //Crear el boton de completado
        let boton = document.createElement('input');
        boton.type = 'checkbox';
        boton.checked = tarea.completado;

        // Cambio del estado del checkbox0
        boton.addEventListener('change', () =>{
            tarea.completado = boton.checked;

            if(tarea.completado){
                alert('Tarea Completada');
                //Agregamos estilo solo al texto
                textoTarea.style.textDecoration = "line-through";
                textoTarea.style.color = "gray";
            }else{
                alert('Tarea Marcada como Incompleta')
                textoTarea.style.textDecoration = "none";
                textoTarea.style.color ="black";
            }
        })

        //Creamos un boton para eliminar
        let btnEliminar = document.createElement('button');
        btnEliminar.innerText = "Eliminar";

        btnEliminar.addEventListener('click', () =>{
            // Eliminar la tarea del arreglo
            tareas = tareas.filter(t => t !== tarea);
            // Actualizar la lista en el DOM
            lista.removeChild(li);
            lista.removeChild(btnEliminar);
        })

        // Damos estilo al boton
        btnEliminar.style.marginLeft = "10px";
        btnEliminar.style.backgroundColor = "red";
        btnEliminar.style.color = "white";
        btnEliminar.style.border = "none";
        btnEliminar.style.padding = "5px 10px";
        btnEliminar.style.cursor = "pointer";
        btnEliminar.style.gap = "30px";
        btnEliminar.style.textDecoration =  "none"

        //Creamos el boton de modificar
        let btnModificar = document.createElement('button');

        btnModificar.addEventListener('click', () =>{
            let nuevoTitulo = prompt("Ingrese el nuevo título de la tarea:", tarea.Titulo);

            if(nuevoTitulo.trim() !== ""){
                tarea.Titulo = nuevoTitulo;
                textoTarea.innerText = `${tarea.Titulo} - ${tarea.fecha}`;

                li.appendChild(boton)
                li.appendChild(btnEliminar);
                li.appendChild(btnModificar)

                alert('Tarea Modificada');
            }
        })

        btnModificar.innerText = "Modificar";
        btnModificar.style.backgroundColor = "blue";
        btnModificar.style.color = "white";
        btnModificar.style.border = "none";
        btnModificar.style.padding = "5px 10px";
        btnModificar.style.cursor = "pointer";
        btnModificar.style.textDecoration =  "none"
       




        lista.appendChild(li);
        li.appendChild(boton);
        li.appendChild(btnEliminar);
        li.appendChild(btnModificar);

        console.log(tareas)
        input.value = "";
    })
})

