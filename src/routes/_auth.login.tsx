import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AtSign,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Users,
  UserRound,
  Briefcase,
  Wallet,
  Building2,
  UserCog,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  demoAccounts,
  findDemoAccount,
  isDemoEnabled,
  setDemoSession,
  type DemoAccount,
  type DemoRole,
} from "@/lib/demo-auth";

export const Route = createFileRoute("/_auth/login")({
  head: () => ({
    meta: [
      { title: "Sign in — AVT NOVA" },
      { name: "description", content: "Sign in to the AVT NOVA secure portal." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

const roleIcon: Record<DemoRole, React.ComponentType<{ className?: string }>> = {
  "super-admin": UserCog,
  principal: Building2,
  teacher: UserRound,
  student: GraduationCap,
  parent: Users,
  accountant: Wallet,
  admission: Briefcase,
};

const schema = z.object({
  username: z.string().trim().min(3, "Please enter your username, email or mobile"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

function LoginPage() {
  const navigate = useNavigate();
  const demoEnabled = isDemoEnabled();
  const [selectedRole, setSelectedRole] = useState<DemoRole>("principal");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function loadDemoCredentials(account: DemoAccount) {
    setSelectedRole(account.role);
    setUsername(account.email);
    setPassword(account.password);
    setError(null);
    setErrors({});
    setNotice(`Demo credentials loaded for ${account.label}. Click Sign in to continue.`);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const res = schema.safeParse({ username, password });
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setPending(true);
    await new Promise((r) => setTimeout(r, 700));

    const account = findDemoAccount(username, password);
    if (!account) {
      setPending(false);
      setError(
        "Those credentials didn't match a demo account. Use one of the demo role cards below to auto-fill.",
      );
      return;
    }
    setDemoSession(account);
    setPending(false);
    navigate({ to: account.landing });
  }

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Sign in to access your school portal.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {notice && !error && (
        <Alert className="mb-4 border-primary/30 bg-primary/5">
          <Sparkles className="h-4 w-4 text-primary" />
          <AlertDescription>{notice}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="username" className="mb-1.5 block text-sm font-medium">
            Email, Mobile Number or User ID
          </Label>
          <div className="relative">
            <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="you@example.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-invalid={!!errors.username}
              className="h-11 pl-9"
            />
          </div>
          {errors.username && <p className="mt-1 text-xs text-destructive">{errors.username}</p>}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <Label htmlFor="password" className="text-sm font-medium">Password</Label>
            <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              name="password"
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              className="h-11 pl-9 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password}</p>}
        </div>

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <Checkbox id="remember" name="remember" />
          <span>Keep me signed in on this device</span>
        </label>

        <Button type="submit" disabled={pending} className="h-11 w-full text-sm font-semibold">
          {pending ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Signing in…</>
          ) : (
            <><ShieldCheck className="h-4 w-4" /> Sign in securely</>
          )}
        </Button>
      </form>

      {demoEnabled && (
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Try Demo Access
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Development preview — credentials auto-fill for review.
              </p>
            </div>
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
              Demo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {demoAccounts.map((a) => {
              const Icon = roleIcon[a.role];
              const active = selectedRole === a.role;
              return (
                <button
                  key={a.role}
                  type="button"
                  onClick={() => loadDemoCredentials(a)}
                  className={cn(
                    "group flex flex-col items-start gap-1 rounded-lg border p-2.5 text-left transition-colors",
                    active
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/40 hover:bg-accent/50",
                  )}
                  aria-pressed={active}
                >
                  <div className="flex w-full items-center gap-1.5">
                    <Icon className={cn("h-3.5 w-3.5", active ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-xs font-semibold text-foreground">{a.label}</span>
                  </div>
                  <span className="line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                    {a.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Need help? Email{" "}
        <a href="mailto:support@vidyalaya.edu.in" className="font-medium text-primary hover:underline">
          support@vidyalaya.edu.in
        </a>
      </p>
    </div>
  );
}
