import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// importamos el modelo de Tarea
import { Tarea } from '../../models/tarea.model';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // definimos una lista de tareas
  tareas = signal<Tarea[]>([
    // cambiamos a objetos para manejar mejor las tareas
    {
      id: Date.now(),      
      descripcion: 'Crear el repositorio del proyecto',
      completada: false
    },
    {
      id: Date.now(),      
      descripcion: 'Diseñar la estructura de la aplicación',
      completada: false
    },
    {
      id: Date.now(),      
      descripcion: 'Crear el tablero de tareas en kanban',
      completada: false
    },
    
  ]);

  // evento para añadir una nueva tarea
  changeHandlerNuevaTarea(event: Event){
    const input = event.target as HTMLInputElement;
    const nuevaTarea = input.value;
    this.agregarTarea(nuevaTarea);
    input.value = '';    
  }

  // función para agregar una tarea nueva
  agregarTarea(descripcion:string){
    const nuevaTarea = {
      id: Date.now(),     
      descripcion,
      completada: false
    };
      this.tareas.update((tareas) => [...tareas, nuevaTarea]);
  }

  // evento para eliminar una tarea
  eliminarTarea(index:number){
    this.tareas.update((tareas) => tareas.filter((tarea, posicion) => posicion !== index));
  }

  // evento para actualizar una tarea
  updateTarea(index:number){
    // lógica para actualizar la tarea
    this.tareas.update((tareas) => {
      return tareas.map((tarea, posicion) =>{
        if (posicion === index){
          return{
            ...tarea,
            completada: !tarea.completada
          }
        }
        return tarea;
      }) 
    });
  }
}
