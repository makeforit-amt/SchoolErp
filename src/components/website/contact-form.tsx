import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone").max(20),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10, "Message is too short").max(2000),
});

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Capture the form node synchronously. React clears `currentTarget` once
    // the handler yields, so reading it after the await below threw
    // "Cannot read properties of null (reading 'reset')" on every successful
    // submit — the toast never fired and the fields never cleared.
    const formEl = e.currentTarget;
    const data = Object.fromEntries(new FormData(formEl)) as Record<string, string>;
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      formEl.reset();
      toast.success("Thank you — we'll be in touch shortly.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" error={errors.name} />
        <Field label="Email" name="email" type="email" error={errors.email} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" error={errors.phone} />
        <Field label="Subject" name="subject" error={errors.subject} />
      </div>
      <div>
        <Label htmlFor="message" className="mb-1.5 block text-sm">Message</Label>
        <Textarea id="message" name="message" rows={5} />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
      </div>
      <Button type="submit" disabled={pending} className="justify-self-start">
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  label, name, type = "text", error,
}: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <Label htmlFor={name} className="mb-1.5 block text-sm">{label}</Label>
      <Input id={name} name={name} type={type} />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
