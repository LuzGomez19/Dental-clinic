import { RouterModule, Routes } from '@angular/router';

import { LandingpageComponent } from './pages/landingpage/landingpage.component';
import { NgModule } from '@angular/core';

const routes: Routes = [
  {
    path: '',
    component: LandingpageComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandingpageRoutingModule { }
