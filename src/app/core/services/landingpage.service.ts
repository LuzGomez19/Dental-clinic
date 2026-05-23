import { API_APOINTMENT_URL, API_DOCTORS_URL, API_KEY_URL, API_NEWSLATTER_URL } from '../constants/api-url.constants';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { IAppointmentDataService, IAppointmentResponseApi, IAppointmentResponseService } from '../interfaces/i-appointment.interface';
import { IKeyResponseApi, IKeyResponseService, IKeyService } from '../interfaces/i-key.interface';
import { IListDoctorsApi, IListDoctorsService } from '../interfaces/i-doctors.interface';
import { INewslatterDataService, INewslatterResponseApi, INewslatterResponseService } from '../interfaces/i-newslatter.interface';
import { Observable, map } from 'rxjs';
import { appointmentAdapter, appointmentResponseAdapter, doctorsAdapter, keyAdapter, keyResponseAdapter, newslatterAdapter, newslatterResponseAdapter } from '../adapters/dental-clinic.adapters';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LandingpageService {  
  constructor(private readonly http: HttpClient) {}

  getHeaders(key: string): HttpHeaders {
    return new HttpHeaders({
      ordProyecto: 'a6093c23ae10457c8t0b8b298fc8b500',
      ordCandidato: key,
    });
  }

  getKey(email: IKeyService): Observable<IKeyResponseService> {
    const candidateEmail = keyAdapter(email);

    return this.http.post<IKeyResponseApi>(API_KEY_URL,candidateEmail, 
      {
        headers: {
          ordProyecto:'a6093c23ae10457c8t0b8b298fc8b500' 
        }
      }
    ).pipe(map(res => keyResponseAdapter(res)));
  }
  
  getDoctors(key: string): Observable<IListDoctorsService> {
    return this.http.get<IListDoctorsApi>(API_DOCTORS_URL,
      {
        headers: this.getHeaders(key),
      }
    ).pipe(map(res => doctorsAdapter(res)));
  }

  createAppointment(key: string, dataAppointment: IAppointmentDataService): Observable<IAppointmentResponseService> {
    const appointmentDataUser = appointmentAdapter(dataAppointment);

    return this.http.post<IAppointmentResponseApi>(API_APOINTMENT_URL, appointmentDataUser,
      {
        headers: this.getHeaders(key),
      }
    ).pipe(map(res => appointmentResponseAdapter(res)));
  }

  newslatter(key: string, newslatterData: INewslatterDataService): Observable <INewslatterResponseService> {
    const newslatterUserData = newslatterAdapter(newslatterData);

    return this.http.post<INewslatterResponseApi>(API_NEWSLATTER_URL,newslatterUserData,
      {
        headers: this.getHeaders(key),
      }
    ).pipe(map(res => newslatterResponseAdapter(res)));
  }
}
