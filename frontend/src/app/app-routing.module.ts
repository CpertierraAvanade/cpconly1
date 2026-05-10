import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OnlyOfficePageComponent } from './onlyoffice-page/onlyoffice-page.component';

const routes: Routes = [
  // Ruta dedicada al editor y a la gestion documental.
  { path: 'onlyoffice', component: OnlyOfficePageComponent },

  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
