import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-labs',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {  

  saludos = 'Saludos a todos y todas';

  // definimos una lista de tareas
  tareas = signal([
    'Instalar Angular',
    'Configurar el entorno de desarrollo local',
    'Crear los primeros componentes',
    'Implementar el enrutamiento',
    'Desplegar la aplicación en producción'
  ]);

  name = signal('Edwar');
  disabled: boolean = true;
  img = 'https://angular.io/assets/images/logos/angular/angular.png';

  persona= signal({
    nombre: 'Edwar V',
    edad: 50,
    direccion: 'Calle Falsa 123'
  });

  // eventos del formulario
  colorCtrl = new FormControl();
  widthCtrl = new FormControl(50, {
    nonNullable: true
  })

  // manejamos los cambios del formulario desde el código
  constructor(){
    this.colorCtrl.valueChanges.subscribe((value) => {
      console.log('Valor del formulario:', value);
    });
  }

  clickHandler(){
    alert('Has hecho click en el botón');
  }

   dblclickHandler(){
    alert('Has hecho doble click en el botón');
  }

  changeHandler(event: Event){
    console.log(event);
  }

  keydownHandler(event: KeyboardEvent){
    const input = event.target as HTMLInputElement;
    console.log(input.value);
  }

  changeEdad(event: Event){
    const input = event.target as HTMLInputElement;
    const edad = Number(input.value);
    this.persona.update((persona) => ({
      ...persona,
      edad
    })
    );
  }

  changeNombre(event: Event){
    const input = event.target as HTMLInputElement;
    const nombre = input.value;
    this.persona.update((persona) => ({
      ...persona,
      nombre
    })
    );
  }
}
