import { ISuccessResponse } from "./i-generic-success.interface";

export interface INewslatterDataService {
    email:    string;
    fullName: string;
}

export interface INewslatterDataApi {
    correo: string;
    nombre: string;
}

export interface INewslatterResponseService extends ISuccessResponse {
    message: string;
    status:  number;
}

export interface INewslatterResponseApi extends ISuccessResponse {
    mensaje: string;
    status:  number;
}