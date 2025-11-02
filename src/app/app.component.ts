import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontApiGpSalinas';

  //Aqui va la logica del componente 
  //inyeccion de dependencias para navegar entre componentes
  constructor(private routing: Router) { }

  abrirMostrar() {
    this.routing.navigate(['/mostrar']);
  }
}