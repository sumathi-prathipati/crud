import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateDataComponent } from './create-data/create-data.component';
import { ListDataComponent } from './list-data/list-data.component';
import { EditDataComponent } from './edit-data/edit-data.component';

const routes: Routes = [
  {path:'create-data',component:CreateDataComponent},
  {path:'list-data',component:ListDataComponent},
  {path:'edit-data/:id',component:EditDataComponent},
  {path:'',redirectTo:'/create-data',pathMatch:'full'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
