import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LOGO_DENTICS } from 'src/app/core/constants/resources.constants';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';

@Component({
  selector: 'toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule, 
    MatToolbarModule, 
    MatSidenavModule
  ]
})

export class ToolbarComponent {
  logoDentics: string = LOGO_DENTICS;
}