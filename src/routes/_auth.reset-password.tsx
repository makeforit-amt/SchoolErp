import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Loader2, CheckCircle2, XCircle } from "lucide-react";

export const Route = createFileRoute("/_auth/reset-password")({
  head: () => ({ meta: [{ title: "Reset Password — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);

  const checks = useMemo(
    () => [
      { label: "At least 8 characters", ok: pw.length >= 8 },
      { label: "Uppercase & lowercase letters", ok: /[a-z]/.test(pw) && /[A-Z]/.test(pw) },
      { label: "Contains a number", ok: /\d/.test(pw) },
      { label: "Contains a symbol", ok: /[^A-Za-z0-9]/.test(pw) },
    ],
    [pw],
  );
  const strength = checks.filter((c) => c.ok).length;
  const match = pw.length > 0 && pw === confirm;
  const canSubmit = strength === 4 && match;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Set a new password</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Choose a strong password to secure your account.
        </p>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!canSubmit) return;
          setPending(true);
          await new Promise((r) => setTimeout(r, 800));
          navigate({ to: "/login" });
        }}
        className="space-y-5"
      >
        <PwField label="New password" value={pw} onChange={setPw} />
        <PwField label="Confirm new password" value={confirm} onChange={setConfirm} />

        <div>
          <div className="mb-2 flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`h-1.5 flex-1 rounded-full ${i < strength ? "bg-primary" : "bg-muted"}`} />
            ))}
          </div>
          <ul className="space-y-1 text-xs">
            {checks.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.ok ? <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> : <XCircle className="h-3.5 w-3.5 text-muted-foreground" />}
                <span className={c.ok ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
              </li>
            ))}
            {confirm.length > 0 && (
              <li className="flex items-center gap-1.5">
                {match ? <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> : <XCircle className="h-3.5 w-3.5 text-destructive" />}
                <span className={match ? "text-foreground" : "text-destructive"}>Passwords match</span>
              </li>
            )}
          </ul>
        </div>

        <Button type="submit" disabled={!canSubmit || pending} className="h-11 w-full text-sm font-semibold">
          {pending ? (<><Loader2 className="h-4 w-4 animate-spin" /> Updating…</>) : "Update password"}
        </Button>
      </form>
      <div className="mt-6 text-center text-sm text-muted-foreground">
        <Link to="/login" className="font-medium text-primary hover:underline">← Back to sign in</Link>
      </div>
    </div>
  );
}

function PwField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <Label className="mb-1.5 block text-sm font-medium">{label}</Label>
      <div className="relative">
        <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input type="password" value={value} onChange={(e) => onChange(e.target.value)} className="h-11 pl-9" />
      </div>
    </div>
  );
}
