import { ISuccessResponse } from "./i-generic-success.interface";

export interface IListDoctorsService extends ISuccessResponse {
    list:   IDataDoctorsService[];
    status: number;
}

export interface IListDoctorsApi extends ISuccessResponse {
    list:   IDataDoctorsApi[];
    status: number;
}

export interface IDataDoctorsService {
    name:       string,
    photo:      string,
    specialty:  string,
    university: string,
}

export interface IDataDoctorsApi {
    name:       string,
    photo:      string,
    specialty:  string,
    university: string,
}