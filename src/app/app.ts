import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReservaViagemComponent } from "./reserva-viagem/reserva-viagem";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReservaViagemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('agencia-viagens');
}
