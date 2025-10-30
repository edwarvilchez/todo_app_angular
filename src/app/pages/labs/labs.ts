import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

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
    'salir a correr',
    'banarme',
    'comer algo',
    'estudiar Angular',
    'programar una app',
    'ver el juego de NBA',
    'dormir'
  ]

}
