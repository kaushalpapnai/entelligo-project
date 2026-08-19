import type { user } from "@/app/types/users";
import Link from "next/link";

const UserCard = ({ users }: { users: user[] }) => {
  return (
    <div>
      {users.map((user: user) => (
        <Link href={`/users/${user.id}`} key={user.id}>
          <div>
            <h1>{user.firstName}</h1>
            <h2>{user.lastName}</h2>
            <p>{user.age}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default UserCard;
