import { getUser } from "@/lib/api/users";
import UserCard from "@/components/UserCard";

export default async function Home() {
  const { users } = await getUser();

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Directory
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Users
          </h1>
        </div>

        <UserCard users={users} />
      </div>
    </main>
  );
}
