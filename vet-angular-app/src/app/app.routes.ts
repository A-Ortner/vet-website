import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { UeberUns } from './components/ueber-uns/ueber-uns';
import { Anfahrt } from './components/anfahrt/anfahrt';
import { Kleintiere } from './components/kleintiere/kleintiere';
import { Pferde } from './components/pferde/pferde';
import { Grosstiere } from './components/grosstiere/grosstiere';
import { Impressum } from './components/impressum/impressum';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'ueber-uns',
        component: UeberUns
    },
    {
        path: 'anfahrt',
        component: Anfahrt
    },
    {
        path: 'heimtiere',
        component: Kleintiere
    },
    {
        path: 'pferde',
        component: Pferde
    },
    {
        path: 'grosstiere',
        component: Grosstiere
    },
    {
        path: 'impressum',
        component: Impressum
    }


];
