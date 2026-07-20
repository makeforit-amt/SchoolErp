import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AtSign, Loader2, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_auth/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot Password — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Forgot your password?</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your email or mobile number and we'll send reset instructions.
        </p>
      </div>
      {done ? (
        <Alert className="mb-4">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>
            If an account exists for that email or mobile, reset instructions are on the way.
          </AlertDescription>
        </Alert>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setPending(true);
            await new Promise((r) => setTimeout(r, 800));
            setPending(false);
            setDone(true);
          }}
          className="space-y-4"
        >
          <div>
            <Label htmlFor="identifier" className="mb-1.5 block text-sm font-medium">Email or mobile number</Label>
            <div className="relative">
              <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="identifier" name="identifier" required className="h-11 pl-9" placeholder="you@example.com" />
            </div>
          </div>
          <Button type="submit" disabled={pending} className="h-11 w-full text-sm font-semibold">
            {pending ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : "Send reset instructions"}
          </Button>
        </form>
      )}
      <div className="mt-6 text-center text-sm text-muted-foreground">
        <Link to="/login" className="font-medium text-primary hover:underline">← Back to sign in</Link>
      </div>
    </div>
  );
}
