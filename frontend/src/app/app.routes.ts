import { Routes } from '@angular/router';
import { PacienteComponent } from './pages/paciente/paciente';
import { CitasComponent } from './pages/citas/citas';
import { DoctoresComponent } from './pages/doctores/doctores';
import { ConfiguracionComponent } from './pages/configuracion/configuracion';
import { Registro } from './pages/registro/registro';


export const routes: Routes = [ 
    { path: 'paciente', component: PacienteComponent},
    { path: 'citas', component: CitasComponent},
    { path: 'doctores', component: DoctoresComponent},
    { path: 'configuracion', component: ConfiguracionComponent},
    { path: 'registro', component: Registro},   
    { path: '',redirectTo:'paciente', pathMatch: 'full'},
];
