import {Component, Input} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';

import {CommonModule} from '@angular/common';
import { IKeyService } from '../../interfaces/i-key.interface';
import {LandingpageService} from 'src/app/core/services/landingpage.service';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatNativeDateModule} from '@angular/material/core';
import {MatSelectModule} from '@angular/material/select';
import { OnlyNumbersDirective } from '../../directives/only-numbers.directive';

@Component({
  selector: 'formAppoinment',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'],
  standalone:true,
  imports: [
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatDatepickerModule,
    MatNativeDateModule,
    CommonModule, 
    FormsModule, 
    ReactiveFormsModule, 
    MatCheckboxModule,
    OnlyNumbersDirective
  ],
})
export class FormComponent {
  
  key: string = '';
  areaCodeValue: string[] = ['01','44','52','34','49','61','81','55'];
  candidateEmail: IKeyService = { 
    email: 'luzyaheliperezgmz40@gmail.com',
  }
  appoinmentForm = this.fb.nonNullable.group({
    fullName: ['', Validators.required],
    areaCode: ['',Validators.required],
    phoneNumber: ['',[Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
    date: ['',Validators.required],
    doctor: ['',Validators.required],
    message: ['',Validators.required],
    agreePolicy: [false, Validators.requiredTrue],
  });

  @Input() nameDoctors: string[] = [];

  constructor(
    private readonly fb: FormBuilder,
    private readonly LandingpageService: LandingpageService,
  ){
    this.getKey(this.candidateEmail);
  }
  
  getKey(email: IKeyService): void {
    this.LandingpageService.getKey(email).subscribe({
      next: res => {
        this.key = res.uuid;
      }
    });
  }
  
  SendForm(): void {
    this.LandingpageService.createAppointment(this.key,this.appoinmentForm.getRawValue()).subscribe({
      next: res => {
        globalThis.alert('Registro exitoso');
      },
      error: err => {
        globalThis.alert('No se pudo realizar el registro');
      }
    });
  }
}