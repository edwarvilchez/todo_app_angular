import { Component, computed, effect, inject, Injector, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

// importamos el modelo de Tarea
import { Tarea } from '../../models/tarea.model';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // definimos una lista de tareas
  tareas = signal<Tarea[]>([
    /*{
      id: Date.now(),
      descripcion: 'Crear la app de tareas',
      completada: false
    },
    {
      id: Date.now(),
      descripcion: 'Crear repositorio en GitHub',
      completada: false
    }*/
  ]);   
 

  injector = inject(Injector);

  ngOnInit(){
    // cargamos las tareas desde el localStorage
    const tareasGuardadas = localStorage.getItem('tareas'); 
    if (tareasGuardadas){
      const tareas = JSON.parse(tareasGuardadas);
      this.tareas.set(JSON.parse(tareasGuardadas));
    }
    this.seguirTareas();
  }

  seguirTareas(){
     // efecto para detectar cambios en la lista de tareas
    effect(() => {
      console.log('Lista de tareas actualizada:', this.tareas());
      localStorage.setItem('tareas', JSON.stringify(this.tareas()));
    }, { injector: this.injector });
  }

  // instaciamos una nueva tarea
  nuevaTareaCtrl = new FormControl('',
    {
      nonNullable: true,
      validators: [
        Validators.required
      ]
    });

// filtramos por el estado de la tarea
filter = signal<'all' | 'pending' | 'completed'>('all'); 
tareasFiltradas = computed(()=>{
  const filtro = this.filter();
  const tareas = this.tareas();
  if (filtro === 'pending'){
    return tareas.filter(tarea => !tarea.completada);
  }     
  else if (filtro === 'completed'){
    return tareas.filter(tarea => tarea.completada);
  } 
  return tareas;
}) 

  // función para agregar una tarea nueva
  agregarTarea(descripcion:string){
    const nuevaTarea = {
      id: Date.now(),     
      descripcion,
      completada: false
    };
      this.tareas.update((tareas) => [...tareas, nuevaTarea]);
  }

  // evento para añadir una nueva tarea
  changeHandlerNuevaTarea(){ 
    if(this.nuevaTareaCtrl.valid){
      const nuevaTarea = this.nuevaTareaCtrl.value.trim();
      if (nuevaTarea !== '') {
        this.agregarTarea(nuevaTarea);
        // limpiamos el formulario
        this.nuevaTareaCtrl.reset();
      } 
    }         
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

  editingTarea(index: number){
    // lógica para actualizar la tarea
    this.tareas.update((tareas) => {
      return tareas.map((tarea, posicion) =>{
        if (posicion === index){
          return{
            ...tarea,
            editing: true
          }
        }
        return {
          ...tarea,
          editing: false
        };
      }) 
    });
  }

   updateTareaDescripcion(index: number, event: Event){
     // lógica para actualizar la descripción de la tarea
    const input = event.target as HTMLInputElement;   
    this.tareas.update((tareas) => {
      return tareas.map((tarea, posicion) =>{
        if (posicion === index){
          return{
            ...tarea,
            descripcion: input.value,
            editing: false
          }
        }
        return tarea;
      }) 
    });
  }

  // función para filtrar las tareas
  changeFilter(filter: 'all' | 'pending' | 'completed'){
    this.filter.set(filter);
  }
}
