import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from './components/users/users.component';
import { CreateComponent } from './components/create/create.component';
import { EditComponent } from './components/edit/edit.component';
import { NgModule } from '@angular/core';

const routes: Routes = [
  {path:'', component:UsersComponent},
  {path : 'create', component : CreateComponent},
  {path : 'edit/:id', component : EditComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
