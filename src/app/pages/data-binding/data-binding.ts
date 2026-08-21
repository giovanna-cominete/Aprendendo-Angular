import { Component } from '@angular/core';
import { Empresa } from '../../core/types/Empresa';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  empresa:Empresa = {
    id: 16,
    nome: "Gunters",
    cnpj: "123.456.789/0001-00",
    endereco:"Rua das Estrelas, 987",
    telefones:["+55 1192345-6789","+55 1198765-4321"],
    ativa: true
  }
}
