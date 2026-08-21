import { Routes } from '@angular/router';
import { Navegacao } from './layout/navegacao/navegacao';
import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Componentes } from './pages/componentes/componentes';
import { DataBinding } from './pages/data-binding/data-binding';
import { ComunicacaoComponentes } from './pages/comunicacao-componentes/comunicacao-componentes';
import { ControlFlow } from './pages/control-flow/control-flow';
import { Responsividade } from './pages/responsividade/responsividade';
import { webSocket } from 'rxjs/webSocket';
import { DataBindingAtividade } from './pages/data-binding-atividade/data-binding-atividade';
import { EventBinding } from './pages/event-binding/event-binding';

export const routes: Routes = [

{
    path:'',
    component:Navegacao,
    children:[
        {
            path:'home',
            component:Home
        },
        {
            path:'componentes',
            component:Componentes
        },
        {
            path:'data-binding',
            component:DataBinding
        },
        {
            path:'data-binding-atividade',
            component:DataBindingAtividade
        },
        {
            path:'comunicacao-componenetes',
            component:ComunicacaoComponentes
        },
        {
            path:'control-flow',
            component:ControlFlow
        },
        {
            path:'responsividade',
            component:Responsividade
        },
        {
            path:'web-socket',
            component:WebSocket
        },
        {
            path:'event-binding',
            component:EventBinding
        }
    ]
}


];