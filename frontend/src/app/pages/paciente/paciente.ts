import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-paciente',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './paciente.html',
  styleUrl: './paciente.css'
})
export class PacienteComponent {

  pacienteData={
    nombre:'',
    apellidos:'',
    telefono:'',
    correo:'',
    sexo:'',
    fecha_nacimiento:'',
    codigo_postal:'',
    calle:'',
    colonia:'',
    num:'',
    ciudad:'',
    fecha_ingreso:'',
   };

    constructor(private router:Router, private http: HttpClient, private toastr: ToastrService){}

  verRegistros(){
    console.log('Navegando a la lista de pacientes')
    this.router.navigate(['/registro']);
  }


   onSubmit(){
    console.log('Enviado los siguientes datos:',this.pacienteData);
    const apiURL ='http://localhost:3000/api/pacientes'
    this.http.post(apiURL,this.pacienteData)
    .subscribe({
      next:(Response) => {
          this.toastr.success('¡Paciente registrado con éxito!', 'Registro Completo');
          this.pacienteData = {nombre: '', apellidos: '', telefono: '', correo: '', sexo: '', fecha_nacimiento: '', codigo_postal: '', calle: '', colonia: '', num: '', ciudad: '',fecha_ingreso: '' };
      },
      error:(error) => {
        this.toastr.error('Hubo un error al registrar al paciente.', 'Error');
        console.error(error);
      }

    });
   }
}
