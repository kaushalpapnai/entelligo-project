import { getUser } from "@/lib/api/users";
import UserCard from "@/components/UserCard";
import type { user } from "@/app/types/users";

const page = async () => {
  const { users } = await getUser();
  console.log(users)

  return (
    <div>
      <UserCard users={users} />
    </div>
  );
};

export default page;
