import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TarefaService } from '../../services/tarefa';

@Component({
  selector: 'app-cadastrar-tarefa',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css'
})
export class CadastrarTarefaComponent {
  titulo: string = '';

  constructor(private tarefaService: TarefaService) {}

  adicionarTarefa() {
    if (this.titulo.trim()) {
      this.tarefaService.adicionar(this.titulo);
      this.titulo = '';
    }
  }
}
