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
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/d490f061-54ce-4e18-9415-8d31290c1e61-5becba1a7cfe8ae95a17609929696768-1024-1024.webp",
        alt: "Imagen de una remera oversize de color marron"
      },
      {
        id: 3,
        titulo: "Pantalon Oversize",
        descripcion: "Foto de pantalon oversize",
        precio: 2002,
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/63011ecb-648d-496f-a624-d8bf7b4686f8-e31b4201fd951c0ddf17613192576138-1024-1024.webp",
        alt: "Imagen de una remera oversize de color marron"
      },{
        id: 4,
        titulo: "Campera Oversize",
        descripcion: "Foto de campera oversize",
        precio: 2004,
        img: "https://acdn-us.mitiendanube.com/stores/002/974/973/products/7a2a4e6d-1b16-48cc-ad57-4a3bfaf5a7ff-4c5fc24f4603322f4b17609931128849-1024-1024.webp",
        alt: "Imagen de una remera oversize de color marron"
      }
    ]
  }
  
  indumentariaSeleccionada: any = null;
  vermas(producto: any){
    this.indumentariaSeleccionada = producto;
  }
}
