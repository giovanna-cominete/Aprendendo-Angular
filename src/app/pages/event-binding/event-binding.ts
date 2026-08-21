import { Component } from '@angular/core';
import { BotaoAdd } from "../../shared/botao-add/botao-add";
import { BotaoRemover } from "../../shared/botao-remover/botao-remover";

@Component({
  selector: 'app-event-binding',
  imports: [BotaoAdd, BotaoRemover],
  templateUrl: './event-binding.html',
  styleUrl: './event-binding.css',
})
export class EventBinding {
  numero: number = 0;

  incrementar(): void {
    this.numero++;
  }

  decrementar(): void {
    if(this.numero > 0){this.numero--}
  }
}
