import { Injectable } from '@angular/core';
import { Grid } from '../Modelos/Grid';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class WebserviceService {
  //Inyeccion de dependencias a la importacion de HttpClient
  constructor(private http: HttpClient) { }
  //Declarar la variable para la URL base del servicio
  private urlMostrar = "http://localhost:9000/ApiGpSalinas/mostrar";

  //funcion para invocar el servicio de mostrar
  mostrarRegistros(){
    //Ajax get a la URL del servicio
    return this.http.get<Grid[]>(this.urlMostrar);
  }
}
