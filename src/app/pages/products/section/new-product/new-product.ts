import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarjetas } from '../../../../models/tarjetas';

/*
FormGroup: Directiva de formularios que agrupa una serie de datos
FormControl: utilizada en conjunto con formgruoup para tomar el valor de una propiedad individual de un formulario
ReactiveFormsModule: Avtiva el uso de formularios reactivos -> se ejecutan mediante una accion y relaciona HTML (interfaz grafica) con TS (logica)
Validators: pide o requiere que un valor exista o sea validaddo como necesario
*/

@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule],
  templateUrl: './new-product.html',
  styleUrl: './new-product.css',
})
export class NewProduct {
  formularioRopa = new FormGroup({
    titulo: new FormControl("", Validators.required),
    descripcion: new FormControl("", Validators.required),
    precio: new FormControl(null, Validators.required),
    img: new FormControl(""),
    alt: new FormControl("")
  });

  coleccionIndumentaria: Tarjetas[] = [];

  private contadorId = 1;

  crearTarjeta() {
    if (this.formularioRopa.valid) {
      const nuevaTarjeta: Tarjetas = {
        /* ID: es el unico valor que lo asignamos previamente -> auto incrementable*/
        id: this.contadorId++,
        /* resto de ´rpíedades toman el valor de cada uno de cada dato definido dentro del formulario */
        titulo: this.formularioRopa.value.titulo!,
        descripcion: this.formularioRopa.value.descripcion!,
        precio: this.formularioRopa.value.precio!,
      }
    }
  }

  /**
   * @description
   */
}
