import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUserById } from "@/lib/api/users";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;
  const user = await getUserById(resolvedParams.id);

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/50 hover:text-primary"
        >
          ← Back to users
        </Link>

        <Card className="overflow-hidden border-border/60 bg-card/90 shadow-sm">
          <CardHeader className="border-b border-border/60 bg-muted/20 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <img
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
                className="h-24 w-24 rounded-full object-cover ring-4 ring-background shadow-md sm:h-28 sm:w-28"
              />

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-primary">
                    Profile
                  </span>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    #{user.id}
                  </span>
                </div>

                <CardTitle className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {user.firstName} {user.lastName}
                </CardTitle>

                <CardDescription className="text-base text-muted-foreground">
                  {user.university}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Personal info
                </p>
                <div className="space-y-3 rounded-xl bg-muted/30 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Age</span>
                    <span className="font-semibold text-foreground">{user.age}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Gender</span>
                    <span className="font-semibold capitalize text-foreground">{user.gender}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Height</span>
                    <span className="font-semibold text-foreground">{user.height} cm</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Contact & address
                </p>
                <div className="space-y-3 rounded-xl bg-muted/30 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</p>
                    <p className="mt-1 break-all text-sm font-medium text-foreground">{user.email}</p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Address</p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {user.address.address}, {user.address.city}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {user.address.state}, {user.address.stateCode} {user.address.postalCode}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default page;
