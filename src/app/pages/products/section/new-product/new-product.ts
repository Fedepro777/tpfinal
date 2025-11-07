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
nuevoPorducto = new FormGroup({
titulo: new FormControl("", Validators.required),
descripcion: new FormControl("", Validators.required),
precio: new FormControl(null, Validators.required), 
img: new FormControl(""),
alt: new FormControl("")
});

coleccionIndumentaria: Tarjetas[] = [];

private contadorId = 1;

crearTarjeta(){}
}
