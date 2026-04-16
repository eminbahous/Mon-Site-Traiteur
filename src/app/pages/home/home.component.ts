import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ProductCardComponent } from '../../component/product-card/product-card'; // nécessaire pour *ngFor

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  // Section Incontournables
  featuredProducts = [
    { name: 'Gravelax de Saumon', description: 'Saumon mariné aux herbes, sous-vide', image: 'assets/gravlax.jpg', price: undefined, hidePrice: true },
    { name: 'Nuggets', description: 'Nuggets de Saumon', price: undefined, hidePrice: true, image: 'assets/nuggets.jpg' },
    { name: 'Plateau Découverte', description: 'Huîtres, crevettes, bulots, sauces', image: 'assets/pdecouverte.jpg', price: undefined, hidePrice: true },
    { name: 'Tartare', description: 'Tartare marin gourmand', image: 'assets/tartare.jpg', price: undefined, hidePrice: true },
  ];

  // Section Plateaux de fruits de mer
  plateauProducts = [
    { name: 'Plateau Découverte', description: 'Huîtres, crevettes, bulots, sauces', price: 30, unitText: '/ plateau', hidePrice: false, image: 'assets/pdecouverte.jpg' },
    { name: 'Plateau Océan', description: 'Huîtres, bulots, sauces', price: 40, unitText: '/ plateau', hidePrice: false, image: 'assets/img.jpg' },
    { name: 'Plateau Deluxe', description: 'Huîtres, langoustines, crevettes, bulots, sauces', price: 50, unitText: '/ plateau', hidePrice: false, image: 'assets/pdeluxe.jpg' },
    { name: 'Plateau Royal', description: 'Huîtres, homard, bulots, crevettes, langoustines, sauces', price: 70, unitText: '/ plateau', hidePrice: false, image: 'assets/proyal.jpg' },
  ];

// Section Salaisons
  salaisonProducts = [
    { name: 'Gravelax de Saumon', description: 'Saumon mariné aux herbes, sous-vide', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/gravlax.jpg' },
    { name: 'Gravelax de Truite', description: 'Truite mariné aux herbes, sous-vide', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/gravlaxtr.jpg' },
    { name: 'Gravelax de Thon', description: 'Thon mariné aux herbes, sous-vide', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/gravlaxth.jpg' },
    { name: 'Gravelax de Saint-Jacque', description: 'Saint-Jacque mariné aux herbes, sous-vide', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/img.jpg' },

  ];

  // Section Side
  sideProducts = [
    { name: 'Tartare', description: 'Tartare gourmand, poisson au choix, sous-vide', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/tartare.jpg' },
    { name: 'Carpaccio', description: 'Carpaccio gourmand, poisson au choix, sous-vide', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/carpaccioSJ.jpg' },
    { name: 'Nuggets', description: 'Nuggets de Saumon', price: 5, unitText: '/ x3', hidePrice: false, image: 'assets/nuggets.jpg' },
    { name: 'Porte-feuille', description: 'Tartare de poisson au choix, assaisonné', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/pf.jpg' },
    { name: 'Roti', description: 'Carpaccio de poisson au choix, assaisonné', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/roti.jpg' },
    { name: 'Bélier', description: 'Recette traditionnelle', price: 5, unitText: '/ 100g', hidePrice: false, image: 'assets/img.jpg' },
  ];


  // Section Rassurance
  services = [
    {
      title: 'Fraîcheur quotidienne',
      description: 'Arrivages directs des criées',
      icon: 'local_florist',
    },
    {
      title: 'Fait maison',
      description: 'Préparé avec soin par nos artisans',
      icon: 'set_meal',
    },
    {
      title: 'Meilleur prix',
      description: 'Des tarifs justes et compétitifs',
      icon: 'verified',
    },
  ];
}
