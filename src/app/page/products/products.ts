import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {
  productos = [
    {
      nombre: 'Camisa Grove Street',
      descripcion: 'Inspirada en los colores de CJ y su banda. 100% algodón.',
      imagen: '/src/app/img/camisa.webp',
      precio: 85000
    },
    {
      nombre: 'Gorra Los Santos',
      descripcion: 'El clásico logo de la ciudad en una gorra negra ajustable.',
      imagen: '/src/app/img/gorra.png',
      precio: 60000
    },
    {
      nombre: 'Póster San Andreas',
      descripcion: 'Arte original de GTA San Andreas, tamaño A2, papel brillante.',
      imagen: '/src/app/img/poster.jpg',
      precio: 40000
    },
    {
      nombre: 'Figura CJ edición limitada',
      descripcion: 'Coleccionable detallado de Carl Johnson con su bici BMX.',
      imagen: '/src/app/img/figura.png',
      precio: 120000
    }
  ];
}

