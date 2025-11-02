import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MostrarComponent } from './Componentes/mostrar/mostrar.component';
//Arreglo de rutas
const routes: Routes = [
  { path: 'mostrar', component: MostrarComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
