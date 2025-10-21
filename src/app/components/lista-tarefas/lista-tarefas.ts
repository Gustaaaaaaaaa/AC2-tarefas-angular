import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TarefaService } from '../../services/tarefa';
import { Tarefa } from '../../models/tarefa';

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css'
})
export class ListaTarefasComponent {
  constructor(private tarefaService: TarefaService) {}

  get tarefas(): Tarefa[] {
    return this.tarefaService.listar();
  }

  remover(id: number) {
    this.tarefaService.remover(id);
  }

  concluir(id: number) {
    this.tarefaService.marcarConcluida(id);
  }

  get contador(): number {
    return this.tarefaService.contar();
  }
}
