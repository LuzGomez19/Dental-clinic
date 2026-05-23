import { Component, Input } from '@angular/core';

import { CommonModule } from '@angular/common';
import { IDataDoctorsService } from '../../interfaces/i-doctors.interface';
import { IMG_CAROUSEL } from '../../constants/resources.constants';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css'],
  standalone:true,
  imports: [
    CommonModule,
    MatCardModule
  ]
})

export class CarouselComponent {
  
  arrowLeft: string = IMG_CAROUSEL.ARROW_LEFT;
  arrowRight: string = IMG_CAROUSEL.ARROW_RIGHT;
  currentPosition: number = 0;
  cardWidth: number = 320;
  
  @Input() doctors: IDataDoctorsService[] = [];

  prevCard(): void {
    if (this.currentPosition > 0) this.currentPosition--;
  }

  nextCard(): void {
    if (this.currentPosition < this.doctors.length - 1) this.currentPosition++;
  }

  get getTransform(): string {
    return `translateX(-${this.currentPosition * this.cardWidth}px)`;
  }
}
