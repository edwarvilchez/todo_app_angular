import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Labs } from './pages/labs/labs';

export const routes: Routes = [

    // definimos la ruta por defecto
    {
        path:'',
        component: Home
    },
    {
        path:'labs',
        component: Labs
    },
    
];
