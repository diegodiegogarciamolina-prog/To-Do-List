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
        li.innerText = `${tarea.Titulo} - ${tarea.fecha}`;

        //Crear el boton de completado
        let boton = document.createElement('input');
        boton.type = 'checkbox';
        boton.checked = tarea.completado;

        // Cambio del estado del checkbox0
        boton.addEventListener('change', () =>{
            tarea.completado = boton.checked;

            if(tarea.completado){
                alert('Tarea Completada');
                //Agregamos estilo
                li.style.textDecoration = "line-through";
                li.style.color = "gray";
            }else{
                alert('Tarea Marcada como Incompleta')
                li.style.textDecoration = "none";
                li.style.color ="black";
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

        //Creamos el boton de modificar
        let btnModificar = document.createElement('button');

        btnModificar.addEventListener('click', () =>{
            let nuevoTitulo = prompt("Ingrese el nuevo título de la tarea:", tarea.Titulo);

            if(nuevoTitulo.trim() !== ""){
                tarea.Titulo = nuevoTitulo;
                li.innerText = `${tarea.Titulo} - ${tarea.fecha}`;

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
        btnEliminar.style.gap = "30px";




        lista.appendChild(li);
        li.appendChild(boton);
        li.appendChild(btnEliminar);
        li.appendChild(btnModificar);

        console.log(tareas)
        input.value = "";
    })
})

