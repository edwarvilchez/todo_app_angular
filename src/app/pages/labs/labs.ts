import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-labs',
  imports: [CommonModule],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {  

  saludos = 'Saludos a todos y todas';

  // definimos una lista de tareas
  tareas = [
    'Instalar Angular',
    'Configurar el entorno de desarrollo local',
    'Crear los primeros componentes',
    'Implementar el enrutamiento',
    'Desplegar la aplicación en producción'
  ];

  name: string = 'Laboratorios Angular';
  disabled: boolean = true;
  img = 'https://angular.io/assets/images/logos/angular/angular.png';

  persona={
    nombre: 'Edwar',
    edad: 48,
    direccion: 'Calle Falsa 123'
  };



}
