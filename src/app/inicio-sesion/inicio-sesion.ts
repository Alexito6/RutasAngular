import { Component } from '@angular/core';
import {Credenciales} from '../credenciales';

@Component({
  selector: 'app-inicio-sesion',
  standalone: false,
  templateUrl: './inicio-sesion.html',
  styleUrl: './inicio-sesion.css',
})
export class InicioSesion {
  constructor(private servicio:Credenciales) {

  }
  ngOnInit() {

  }
  comprobarCredenciales(correo:string,contrasenya:string){
    let cBack=this.servicio.obtenerCredencialesBack();
    if (correo===cBack.correo && contrasenya===cBack.contrasenya){
      alert("Sesion iniciada >:v");
      localStorage.setItem('token', "1234");
    }
    else{
      alert("No eh");
    }
  }
}
