export interface IUser {
    name: string,
    email: string,
    password: string,
    phoneNo?: number

    validatePassword(password:string): Promise<boolean>;
}

export interface registerBody {
    name: string,
    email: string,
    password: string,
    phoneNo?: number
}

export interface loginBody {
    email: string,
    password: string,
}

