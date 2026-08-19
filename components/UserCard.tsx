import type { user } from "@/app/types/users";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const UserCard = ({ users }: { users: user[] }) => {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {users.map((user: user) => (
        <Link
          href={`/${user.id}`}
          key={user.id}
          className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Card className="h-full border-border/60 bg-card/80 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-4">
                <img
                  src={user.image}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-muted"
                />
                <div className="min-w-0">
                  <CardTitle className="truncate text-base font-semibold text-foreground">
                    {user.firstName} {user.lastName}
                  </CardTitle>
                  <CardDescription className="truncate text-xs text-muted-foreground">
                    {user.university}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-0 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Age</span>
                <span className="font-medium text-foreground">{user.age}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Gender</span>
                <span className="font-medium capitalize text-foreground">{user.gender}</span>
              </div>

              <div className="rounded-md bg-muted/40 p-3">
                <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Email
                </p>
                <p className="mt-1 break-all text-xs text-foreground sm:text-sm">
                  {user.email}
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default UserCard;
