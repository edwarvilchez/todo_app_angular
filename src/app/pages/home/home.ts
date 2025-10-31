import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // definimos una lista de tareas
  tareas = signal([
    'Crear el repositorio del proyecto',
    'Diseñar la estructura de la aplicación',
    'Planificar las fases del desarrollo',
    'Crear el proyecto en Projects de GitHub',
    'Instalar Angular',
    'Configurar el entorno de desarrollo local',
    'Crear los primeros componentes',
    'Implementar el enrutamiento',
    'Desplegar la aplicación en producción'
  ]);

  // evento para añadir una nueva tarea
  changeHandlerNuevaTarea(event: Event){
    const input = event.target as HTMLInputElement;
    const nuevaTarea = input.value;
    this.tareas.update((tareas) => [...tareas, nuevaTarea]);
  }

  // evento para eliminar una tarea
  eliminarTarea(index:number){
    this.tareas.update((tareas) => tareas.filter((tarea, posicion) => posicion !== index));
  }


}
