import { ISuccessResponse } from "./i-generic-success.interface";

export interface IAppointmentResponseService extends ISuccessResponse {
    message: string;
    status:  number;
}

export interface IAppointmentResponseApi extends ISuccessResponse {
    mensaje: string;
    status:  number;
}

export interface IAppointmentDataService {
    areaCode:    string;
    date:        string;
    doctor:      string;
    fullName:    string;
    message:     string;
    phoneNumber: string;
}

export interface IAppointmentDataApi {
    doctor:   string;
    fecha:    string;
    nombre:   string;
    mensaje:  string;
    telefono: string;
}