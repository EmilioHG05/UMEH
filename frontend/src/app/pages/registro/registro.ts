import { Component, OnInit } from '@angular/core';
//import { EditPacienteModal } from '../../components/edit-paciente-modal/edit-paciente-modal';
import { EditPacienteModal } from '../../components/edit-paciente-modal/edit-paciente-modal';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [EditPacienteModal, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})

export class Registro implements OnInit{
  isModalVisible = false;
  pacienteSeleccionado: any;
pacientes: any[] = [];

currentPage: number = 1;
itemsPerPage: number = 10;
totalItems: number = 0;

constructor(private http: HttpClient){}

    ngOnInit() {
  this.cargarPacientes();
}


cargarPacientes(){
  const url = `http://localhost:3000/api/pacientes?page=${this.currentPage}&limit=${this.itemsPerPage}`;
  this.http.get<any>(url).subscribe(response => {
    this.pacientes = response.pacientes;
    this.totalItems = response.total;
  });
}

goToPage(page:number){
  this.currentPage = page;
  this.cargarPacientes();
}

getPages(): number[]{
  const pageCount = Math.ceil(this.totalItems / this.itemsPerPage);
  return Array.from({ length: pageCount }, (_, i) => i +1 );
}

  openEditModal(paciente: any){
    this.pacienteSeleccionado = {...paciente};
     this.isModalVisible = true;
  }

  closeModal(){
  this.isModalVisible = false;
}


  recargarPacientes(){
  this.closeModal();
  this.cargarPacientes();
}

   borrarPaciente(id: number) {
    if (!confirm('¿Estás seguro de que quieres eliminar a este paciente?')) {
      return; 
    }
    const url = `http://localhost:3000/api/pacientes/${id}`;

  
    this.http.delete(url).subscribe({
      next: (response) => {
        alert('Paciente eliminado con éxito');
        console.log(response);
        this.pacientes = this.pacientes.filter(p => p.id_paciente !== id);
      },
      error: (error) => {
        alert('Error al eliminar el paciente');
        console.error(error);
      }
    });
   }
}
