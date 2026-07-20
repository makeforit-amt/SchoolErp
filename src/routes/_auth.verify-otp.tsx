import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/_auth/verify-otp")({
  head: () => ({ meta: [{ title: "Verify OTP — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: VerifyOtp,
});

function VerifyOtp() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [seconds, setSeconds] = useState(45);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Verify your identity</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter the 6-digit code we sent to your registered mobile / email.
        </p>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (code.length !== 6) return;
          setPending(true);
          await new Promise((r) => setTimeout(r, 700));
          navigate({ to: "/reset-password" });
        }}
        className="space-y-6"
      >
        <div className="flex justify-center">
          <InputOTP maxLength={6} value={code} onChange={setCode}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <Button type="submit" disabled={pending || code.length !== 6} className="h-11 w-full text-sm font-semibold">
          {pending ? (<><Loader2 className="h-4 w-4 animate-spin" /> Verifying…</>) : "Verify code"}
        </Button>
        <div className="text-center text-xs text-muted-foreground">
          {seconds > 0 ? (
            <>Resend code in {seconds}s</>
          ) : (
            <button type="button" className="font-medium text-primary hover:underline" onClick={() => setSeconds(45)}>
              Resend code
            </button>
          )}
        </div>
      </form>
      <div className="mt-6 text-center text-sm text-muted-foreground">
        <Link to="/login" className="font-medium text-primary hover:underline">← Back to sign in</Link>
      </div>
    </div>
  );
}
