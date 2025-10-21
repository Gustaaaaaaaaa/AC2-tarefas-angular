import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = [];
  private nextId = 1;

  listar(): Tarefa[] {
    return [...this.tarefas];
  }

  adicionar(titulo: string): void {
    const tarefa: Tarefa = {
      id: this.nextId++,
      titulo: titulo.trim(),
      concluida: false
    };
    this.tarefas.push(tarefa);
  }

  remover(id: number): void {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }

  marcarConcluida(id: number): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
    }
  }

  contar(): number {
    return this.tarefas.length;
  }
}
