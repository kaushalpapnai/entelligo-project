export interface user {
    id:number,
    firstName: string,
    lastName: string,
    age: number,
    address: object,
    email:string,
    height:number,
    image:string,
    university:string,
    gender:string
}


export interface usersResponse {
    users: user [],
    total: number,
    skip: number,
    limit: number,
}