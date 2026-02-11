import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Principal} from './principal/principal';
import {Secundaria} from './secundaria/secundaria';
import {InicioSesion} from './inicio-sesion/inicio-sesion';
import {Perfil} from './perfil/perfil';
import {authGuard} from './auth-guard';

const routes: Routes = [
  {path:'',component: Principal},
  {path:'secundaria',component: Secundaria},
  {path:'inicio-sesion',component: InicioSesion},
  {path:'perfil',component: Perfil, canActivate:[authGuard]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
