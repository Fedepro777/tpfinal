import { Component } from '@angular/core';
import { Tarjetas } from '../../models/tarjetas';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})

export class Products {

/*
Propiedades en Angular -> variables
propiedad publica: libre acceso a su contenido 
propiedad privada: contenido restringido
*/

  public infoIndumentaria: Tarjetas[];



  constructor() {
    this.infoIndumentaria = [
      {
        id: 1,
        titulo: "Remera oversize",
        descripcion: "Foto de remera oversize",
        precio: 200,
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/041dcfad-bc54-406c-9ad7-aec3d018dc02-8a31c2054d78a89f3717613458430116-640-0.webp",
        alt: "Imagen de una remera oversize de color marron"
      },
      {
        id: 2,
        titulo: "Buzo Oversize",
        descripcion: "Foto de buzo oversize",
        precio: 2003,
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/041dcfad-bc54-406c-9ad7-aec3d018dc02-8a31c2054d78a89f3717613458430116-640-0.webp",
        alt: "Imagen de una remera oversize de color marron"
      },
      {
        id: 3,
        titulo: "Pantalon Oversize",
        descripcion: "Foto de pantalon oversize",
        precio: 2002,
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/041dcfad-bc54-406c-9ad7-aec3d018dc02-8a31c2054d78a89f3717613458430116-640-0.webp",
        alt: "Imagen de una remera oversize de color marron"
      },{
        id: 4,
        titulo: "Campera Oversize",
        descripcion: "Foto de campera oversize",
        precio: 2004,
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/041dcfad-bc54-406c-9ad7-aec3d018dc02-8a31c2054d78a89f3717613458430116-640-0.webp",
        alt: "Imagen de una remera oversize de color marron"
      }
    ]
  }
}
