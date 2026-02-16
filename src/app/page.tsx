import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ArrowRight, PieChart, TrendingUp, Wallet } from "lucide-react";

export default async function Home() {
  const user = await getUser();
  if (user) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wallet className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">BudgetBuddy</span>
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link href="/auth/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-20 pb-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Take control of your{" "}
            <span className="text-primary">finances</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Track your income and expenses, visualize spending patterns, and
            make smarter financial decisions with BudgetBuddy.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="gap-2">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="rounded-xl border bg-card p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Track Spending</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Log every transaction and categorize your spending effortlessly.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <PieChart className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Visual Insights</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Beautiful charts show where your money goes each month.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Wallet className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Custom Categories</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Create categories that match your lifestyle and spending habits.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
