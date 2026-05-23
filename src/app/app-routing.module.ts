import { RouterModule, Routes } from '@angular/router';

import { NgModule } from '@angular/core';

const routes: Routes = [
  {
    path: 'dentalclinic',
    children: [
      {
        path: 'landingpage',
        loadChildren: () => import('./modules/landingpage.module').then(m => m.LandingpageModule)
      },
      {
        path: '**',
        redirectTo: 'landingpage'
      }
    ]
  },
  {
    path:'**',
    redirectTo: 'dentalclinic'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
