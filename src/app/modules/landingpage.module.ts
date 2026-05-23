import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CarouselComponent } from '../core/components/carousel/carousel.component';
import { CommonModule } from '@angular/common';
import { FormComponent } from '../core/components/form/form.component';
import { LandingpageComponent } from './pages/landingpage/landingpage.component';
import { LandingpageRoutingModule } from './landingpage-routing.module';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgModule } from '@angular/core';
import { ToolbarComponent } from '../core/components/toolbar/toolbar.component';

@NgModule({
  declarations: [
    LandingpageComponent,
  ],
  imports: [
    CommonModule,
    LandingpageRoutingModule,
    ToolbarComponent,
    MatCardModule,
    MatFormFieldModule,
    FormComponent,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    CarouselComponent,
  ]
})
export class LandingpageModule { }
