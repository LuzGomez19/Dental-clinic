import { CARDS_STEPS_FOR_SERVICE, PRINCIPAL_PAGE, PROVIDERS } from 'src/app/core/constants/resources.constants';
import { FormBuilder, Validators } from '@angular/forms';

import { Component } from '@angular/core';
import { IDataDoctorsService } from 'src/app/core/interfaces/i-doctors.interface';
import { IKeyService } from 'src/app/core/interfaces/i-key.interface';
import { IStepsInformation } from 'src/app/core/interfaces/i-landing.interface';
import { LandingpageService } from '../../../core/services/landingpage.service';
import { REGEX } from 'src/app/core/constants/regex.constants';

@Component({
  selector: 'app-landingpage',
  templateUrl: './landingpage.component.html',
  styleUrls: ['./landingpage.component.css'],
})

export class LandingpageComponent {
  key: string = '';
  imgIlustration: string = PRINCIPAL_PAGE.ILUSTRATION;
  cardOneStepsService: string = CARDS_STEPS_FOR_SERVICE.PHONE;
  cardTwoStepsService: string = CARDS_STEPS_FOR_SERVICE.CALENDAR;
  cardThreeStepsService: string = CARDS_STEPS_FOR_SERVICE.ADD;
  imgProviders: string = PROVIDERS.IMG_LEFT;
  iconProvider: string = PROVIDERS.ICON;
  nameDoctors: string[] = [];
  providersList: string[] = [
    'Check ups', 
    'Emergencies', 
    'Cosmetic dentistry', 
    'Dental implants', 
    'Orthodontics', 
    'Children’s dentistry', 
    'Preventative checks', 
    'Telephone consultations'
  ];
  doctors: IDataDoctorsService[] = [];
  candidateEmail: IKeyService = { 
    email: 'luzyaheliperezgmz40@gmail.com',
  }
  cardStepsInformation: IStepsInformation[] = [
    {
      img: CARDS_STEPS_FOR_SERVICE.PHONE,
      text: 'Call for appoinment',
    },
    {
      img: CARDS_STEPS_FOR_SERVICE.CALENDAR,
      text: 'Get a Date & Serial',
    },
    {
      img: CARDS_STEPS_FOR_SERVICE.ADD,
      text: 'Consult your dentist',
    }
  ];
  newslatterForm = this.fb.nonNullable.group({
    fullName: ['', Validators.required],
    email: ['', Validators.required, Validators.pattern(REGEX.EMAIL)],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly LandingpageService: LandingpageService
  ){
    this.getKey(this.candidateEmail);
  }
  
  getKey(email: IKeyService): void {
    this.LandingpageService.getKey(email).subscribe({
      next: res => {
        this.key = res.uuid;
        this.getDoctors();
      }
    });
  }
  
  getDoctors(): void {
    this.LandingpageService.getDoctors(this.key).subscribe({
      next: res => {
        this.doctors = res.list;
        this.nameDoctors = this.doctors.map(doctor => doctor.name);
      }
    });
  }

  sendNewslatter(): void {
    this.LandingpageService.newslatter(this.key,this.newslatterForm.getRawValue()).subscribe({
      next: res => {
        globalThis.alert('Subscripción exitosa');
      },
      error: err => {
        globalThis.alert('No se pudo realizar la subscripción');
      }
    });
  }
}