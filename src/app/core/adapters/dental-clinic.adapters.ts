import { IAppointmentDataApi, IAppointmentDataService, IAppointmentResponseApi, IAppointmentResponseService } from "../interfaces/i-appointment.interface";
import { IKeyApi, IKeyResponseApi, IKeyResponseService, IKeyService } from "../interfaces/i-key.interface";
import { IListDoctorsApi, IListDoctorsService } from "../interfaces/i-doctors.interface";
import { INewslatterDataApi, INewslatterDataService, INewslatterResponseApi, INewslatterResponseService } from "../interfaces/i-newslatter.interface";

export const keyAdapter = (res: IKeyService): IKeyApi => ({
    correo: res.email,
});

export const keyResponseAdapter = (res: IKeyResponseApi): IKeyResponseService => ({
    uuid: res.uuid,
});

export const doctorsAdapter = (res: IListDoctorsApi): IListDoctorsService => ({
    list: res.list,
    status: res.status,
    success: res.success,
});

export const appointmentAdapter = (res: IAppointmentDataService): IAppointmentDataApi => ({
    doctor: res.doctor,
    fecha: res.date,
    mensaje: res.message,
    nombre: res.fullName,
    telefono: res.areaCode + res.phoneNumber,
});

export const appointmentResponseAdapter = (res: IAppointmentResponseApi): IAppointmentResponseService => ({
    message: res.mensaje,
    status: res.status,
    success: res.success,
});

export const newslatterAdapter = (res: INewslatterDataService): INewslatterDataApi => ({
    correo: res.email,
    nombre: res.fullName,
});

export const newslatterResponseAdapter = (res: INewslatterResponseApi): INewslatterResponseService => ({
    success: res.success,
    status: res.status,
    message: res.mensaje,
});