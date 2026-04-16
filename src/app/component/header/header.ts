import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgFor],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  menu = ['Plateaux', 'Salaisons', 'Gravelax', 'Notre Histoire'];
  logo = 'Maison Emin';
}
