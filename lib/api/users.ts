import { user, usersResponse } from "@/app/types/users";

export const getUser = async () => {
  try{
    const response = await fetch("https://dummyjson.com/users");
  
    if(!response.ok){
      throw new Error("Failed to fetch Users")
    }
  
    const data: usersResponse = await response.json();
  
    return data;

  }catch(error){
    throw new Error("Unable to load users")
  }
};

export const getUserById = async (id: string) => {
  try{
    const response = await fetch(`https://dummyjson.com/users/${id}`);
      if(!response.ok){
      throw new Error("Failed to fetch User")
    }
    const data: user = await response.json();
    return data;

  }catch(error){
    throw new Error("Unbale to load user");
  }
};
