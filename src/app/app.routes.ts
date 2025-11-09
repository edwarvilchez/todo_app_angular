import { Routes } from '@angular/router';
import { Home } from './pages/home/home';


export const routes: Routes = [

    // definimos la ruta por defecto
    {
        path:'',
        component: Home
    },     
];
