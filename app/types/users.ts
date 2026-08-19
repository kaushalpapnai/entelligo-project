interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
}

export interface user {
    id:number,
    firstName: string,
    lastName: string,
    age: number,
    address: Address,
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