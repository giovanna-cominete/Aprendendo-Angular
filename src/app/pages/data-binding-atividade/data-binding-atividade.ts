import { Component } from '@angular/core';
import { Filme } from '../../core/types/Filme';
import { Personagem } from '../../core/types/Personagem';

@Component({
  selector: 'app-data-binding-atividade',
  imports: [],
  templateUrl: './data-binding-atividade.html',
  styleUrl: './data-binding-atividade.css',
})
export class DataBindingAtividade {
  filme:Filme ={
    nome: "Harry Potter e a Pedra Filosofal",
    duracao: "2 horas e 32 minutos",
    classificacao: "Livre",
    sinopse: "Harry Potter, um órfão criado por tios cruéis, descobre aos 11 anos que é um bruxo. Convidado para estudar na Escola de Magia e Bruxaria de Hogwarts, ele faz amigos leais como Rony e Hermione, aprende sobre seu passado e impede que o malvado Lord Voldemort roube a Pedra Filosofal.",
    genero: "Fantasia e aventura",
    emCartaz: true,
    anoLancamento: 1997,
    elencoPrincipal: [" Daniel Radcliffe", " Rupert Grint", " e Emma Watson"]
  }
  personagem:Personagem ={
    nome: "Epaminondas",
    idade: 87,
    caracteristicasFisicas: ["Corcundo"," Cabelo Preto", " Baixo", " Olhos Escuros"],
    personalidade: ["Confuso"," Esquisito"," Teimoso"," Engraçado"," Aleatório"],
    habilidades: ["Super força"," Combate com bengala", " Cura"],
    historia: "Um dia acordou em um hospital abandonado com um bando de adolescentes e com um cara rabugento que insiste em chama-lo de Epaminondas (seu nome é Eduardo, obviamente). Ele precisa descobrir como sair sem ser devorado por monstros de gosma, carne e fumaça, que por algum motivo parecem adoraveis (seu objetivo rapidamente se transforma em domestica-los). - Alguém para o Epaminondas! - Ai pessoal, Quem é Epaminondas?",
    genero: "Masculino",
    itens: ["Bengala"," Vara de pescar"," Cooler"," Poções"," Pote de Farofa"," Pokebola..?"],
  }
}
