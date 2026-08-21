import { Component, EventEmitter, Output } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-botao-remover',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './botao-remover.html',
  styleUrl: './botao-remover.css',
})
export class BotaoRemover {
    @Output() botaoClicado = new EventEmitter<void>();
}
