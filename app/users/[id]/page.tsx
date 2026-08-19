import { getUserById } from '@/lib/api/users';
import React from 'react'

const page = async({params}: {params:Promise<{id:string}>}) => {
    const resolvedParams = await params;
    const id = resolvedParams.id
    const user = await getUserById(id)
    console.log(user)
  return (
    <div>
      <h1>{user?.firstName}</h1>
      <h1>{user?.lastName}</h1>
      <h1>{user?.age}</h1>
      <h1>{user?.address.address}</h1>
      <h1>{user?.email}</h1>
      <h1>{user?.height}</h1>
    </div>
  )
}

export default page
