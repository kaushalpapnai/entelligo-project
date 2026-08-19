import { user, usersResponse } from "@/app/types/users";

export const getUser = async () => {
  const response = await fetch("https://dummyjson.com/users");

  const data: usersResponse = await response.json();

  return data;
};

export const getUserById = async (id: string) => {
  const response = await fetch(`https://dummyjson.com/users/${id}`);
  const data: user = await response.json();
  return data;
};
