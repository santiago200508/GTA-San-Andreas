import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  nombre: string = '';
  correo: string = '';
  mensaje: string = '';

  enviarFormulario() {
    if (this.nombre && this.correo && this.mensaje) {
      alert(`Gracias ${this.nombre}, tu mensaje ha sido enviado correctamente.`);
      this.nombre = '';
      this.correo = '';
      this.mensaje = '';
    } else {
      alert('Por favor, completa todos los campos antes de enviar.');
    }
  }
}
