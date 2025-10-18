import { Component, OnInit } from '@angular/core';
import { EditDoctorModal } from "../../components/edit-doctor-modal/edit-doctor-modal";
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-doctores',
  imports: [EditDoctorModal, CommonModule, FormsModule],
  standalone:true,
  templateUrl: './doctores.html',
  styleUrl: './doctores.css'
})
export class DoctoresComponent implements OnInit {

  doctorData = {
    nombre: '',
    apellidos: '',
    cedula_prof: '',
    telefono: '',
    correo: '',
    especialidad: '',
  };

 
  medicos: any[] = [];
  

  isModalVisible = false;
  medicoSeleccionado: any;



  constructor(private http: HttpClient, private toastr: ToastrService) {}
  ngOnInit() {
    this.cargarMedicos(); 
  }


  // LEER 
  cargarMedicos() {
    const apiURL = 'http://localhost:3000/api/doctores';
    this.http.get<any[]>(apiURL).subscribe({
      next: (data) => {
        this.medicos = data;
        console.log('Médicos cargados:', this.medicos);
      },
      error: (error) => {
        this.toastr.error('No se pudieron cargar los registros de los médicos');
        console.error('Error al cargar los médicos:', error);
      }
    });
  }

  // CREAR 
  onSubmit() {
    if (!this.doctorData.nombre || !this.doctorData.apellidos || !this.doctorData.cedula_prof) {
      this.toastr.warning('Por favor, llena los campos obligatorios.');
      return;
    }

    const apiURL = 'http://localhost:3000/api/doctores';
    this.http.post(apiURL, this.doctorData).subscribe({
      next: (response) => {
        this.toastr.success('¡Médico registrado con éxito!');
        this.doctorData = { nombre: '', apellidos: '', cedula_prof: '', telefono: '', correo: '', especialidad: '' };
        this.cargarMedicos();
      },
      error: (error) => {
        this.toastr.error('Hubo un error al registrar el médico.', 'Error');
        console.error(error);
      }
    });
  }

  // BORRAR 
  borrarMedico(id: number) {
    if (!confirm('¿Estás seguro de que quieres eliminar a este médico?')) {
      return; 
    }
    const url = `http://localhost:3000/api/doctores/${id}`;
    
    this.http.delete(url).subscribe({
      next: (response) => {
        this.toastr.success('Médico eliminado con éxito');
        this.medicos = this.medicos.filter(m => m.id_medico !== id);
      },
      error: (error) => {
        this.toastr.error('Error al eliminar el médico');
        console.error(error);
      }
    });
  }
  
  // ACTUALIZAR 
  openEditModal(medico: any) {
    this.medicoSeleccionado = {...medico}; 
    this.isModalVisible = true; 
  }

  closeModal() {
    this.isModalVisible = false;
  }

  
  recargarMedicos() {
    this.closeModal();
    this.cargarMedicos();
  }
}