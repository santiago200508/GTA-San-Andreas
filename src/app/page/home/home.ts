import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  // Aquí podrías manejar dinámicamente las imágenes o datos del carrusel
  slides = [
    { image: 'assets/gta1.jpg', title: 'Welcome to Los Santos', desc: 'The city of chaos, crime, and opportunity.' },
    { image: 'assets/gta2.jpg', title: 'Grove Street 4 Life', desc: 'Respect is everything. Earn it or lose it.' },
    { image: 'assets/gta3.jpg', title: 'San Andreas', desc: 'Live fast, die young, and make your mark.' }
  ];
}

