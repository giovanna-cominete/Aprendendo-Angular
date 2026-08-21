import { Component, EventEmitter, Output } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-botao-add',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './botao-add.html',
  styleUrl: './botao-add.css',
})
export class BotaoAdd {
  @Output() botaoClicado = new EventEmitter<void>();
}
