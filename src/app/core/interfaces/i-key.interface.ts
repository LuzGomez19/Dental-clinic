import { ISuccessResponse } from "./i-generic-success.interface";

export interface IKeyService {
    email: string;
}

export interface IKeyApi {
    correo: string;
}

export interface IKeyResponseService {
    uuid: string;
}

export interface IKeyResponseApi extends ISuccessResponse {
    uuid: string;
}