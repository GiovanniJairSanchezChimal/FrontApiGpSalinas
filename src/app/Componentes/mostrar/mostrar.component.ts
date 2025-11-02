import { Component } from '@angular/core';
import { WebserviceService } from 'src/app/Servicios/webservice.service';
import { Grid } from 'src/app/Modelos/Grid';
@Component({
  selector: 'app-mostrar',
  templateUrl: './mostrar.component.html',
  styleUrls: ['./mostrar.component.css']
})
export class MostrarComponent {
  //Aqui va la logica del componente
  constructor(private servicio: WebserviceService) { }

  //Declarar variable para tipo coleccion
  registrosBd:Grid[];
  ngOnInit(){
    this.servicio.mostrarRegistros().subscribe(data=>{
      this.registrosBd=data;
    })

  }
}