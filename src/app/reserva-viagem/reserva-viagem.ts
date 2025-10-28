import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reserva-viagem',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reserva-viagem.html',
  styleUrls: ['./reserva-viagem.css']
})
export class ReservaViagemComponent implements OnInit {
  formulario!: FormGroup;
  destinos = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  get f() {
    return this.formulario.controls;
  }


  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    const dadosSalvos = localStorage.getItem('reserva');
    const dados = dadosSalvos ? JSON.parse(dadosSalvos) : {};

    this.formulario = this.fb.group({
      destino: [dados.destino || '', Validators.required],
      dataIda: [dados.dataIda || '', Validators.required],
      dataVolta: [dados.dataVolta || '', Validators.required],
      passageiros: [dados.passageiros || '', [Validators.required, Validators.min(1), Validators.max(5)]],
      email: [dados.email || '', [Validators.required, Validators.email]]
    });

    // salva automaticamente no localStorage
    this.formulario.valueChanges.subscribe(() => {
      localStorage.setItem('reserva', JSON.stringify(this.formulario.value));
    });
  }

  
  dataVoltaInvalida(): boolean {
    const ida = this.formulario.get('dataIda')?.value;
    const volta = this.formulario.get('dataVolta')?.value;
    return ida && volta ? new Date(volta) <= new Date(ida) : false;
  }

  enviar(): void {
    console.log(this.formulario.value);
    alert('Reserva enviada com sucesso!');
    localStorage.removeItem('reserva');
    this.formulario.reset();
  }
}
