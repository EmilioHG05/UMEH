import { Component, EventEmitter, Output, Input} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-paciente-modal',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-paciente-modal.html',
  styleUrl: './edit-paciente-modal.css'
})
export class EditPacienteModal {

  @Input() paciente:any;

   @Output() close = new EventEmitter<void>();
   @Output() pacienteActualizado = new EventEmitter<void>();

  constructor (private http: HttpClient, private toastr: ToastrService){}


  onClose(){
    this.close.emit();
  }

  guardarCambios(){
    const url = `http://localhost:3000/api/pacientes/${this.paciente.id_paciente}`;
    this.http.put(url, this.paciente).subscribe({
      next: (response) => {
        this.toastr.success('¡Paciente actualizado con éxito!');
        this.pacienteActualizado.emit(); 
      },
      error: (error) => {
        this.toastr.error('Error al actualizar el paciente.');
        console.error(error);
      }
    });
  }

}
