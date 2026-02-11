import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Credenciales {
  usuarios=[
    {correo:"quiensabe@no", contrasenya:"JordiGod"},
  ]
  constructor() {

  }
  obtenerCredencialesBack(){
    return this.usuarios[0];
  }
}
