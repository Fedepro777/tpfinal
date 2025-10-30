import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarjetas } from './models/tarjetas';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'

})
export class App {
  protected readonly title = signal('proyecto-final');
}
