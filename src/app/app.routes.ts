import { Routes } from '@angular/router';
import { CadastrarTarefaComponent } from './components/cadastrar-tarefa/cadastrar-tarefa';
import { ListaTarefasComponent } from './components/lista-tarefas/lista-tarefas';

export const routes: Routes = [
  { path: '', redirectTo: 'cadastrar', pathMatch: 'full' },
  { path: 'cadastrar', component: CadastrarTarefaComponent },
  { path: 'lista', component: ListaTarefasComponent }
];
