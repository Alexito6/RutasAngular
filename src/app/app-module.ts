import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Principal } from './principal/principal';
import { Secundaria } from './secundaria/secundaria';
import { InicioSesion } from './inicio-sesion/inicio-sesion';
import { Perfil } from './perfil/perfil';

@NgModule({
  declarations: [
    App,
    Principal,
    Secundaria,
    InicioSesion,
    Perfil
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
