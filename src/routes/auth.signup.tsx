import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/shop/PageShell";
import { useAuth } from "@/lib/store/AuthContext";
import { images } from "@/lib/home-data";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type Form = z.infer<typeof schema>;

export const Route = createFileRoute("/auth/signup")({
  head: () => ({
    meta: [
      { title: "Create your Poushtiq account" },
      { name: "description", content: "Join the Poushtiq family and start your wellness journey." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit((data) => {
    setBusy(true);
    const r = auth.signup(data.name, data.email, data.password);
    if (!r.ok) { toast.error(r.message); setBusy(false); return; }
    toast.success(r.message);
    navigate({ to: "/account" });
  });

  return (
    <PageShell>
      <section className="mx-auto grid min-h-[70vh] max-w-[1440px] gap-0 px-6 py-10 lg:grid-cols-2">
        <div className="relative hidden overflow-hidden rounded-3xl lg:block">
          <img src={images.heroPouch} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-transparent to-earth/40" />
          <div className="absolute bottom-8 left-8 right-8 text-cream">
            <p className="font-display text-2xl leading-snug">Join 25,000+ Indian families who begin their day with Poushtiq.</p>
          </div>
        </div>
        <div className="flex flex-col justify-center py-10 lg:pl-16">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3 w-3" /> Get started
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Create your account</h1>
          <p className="mt-3 text-muted-foreground">Faster checkout, saved wishlists and your personal orders view.</p>

          <form onSubmit={onSubmit} className="mt-8 max-w-md space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">Full name</span>
              <input {...register("name")} className={inputCls} autoComplete="name" />
              {errors.name ? <span className="mt-1 block text-xs text-destructive">{errors.name.message}</span> : null}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">Email</span>
              <input type="email" {...register("email")} className={inputCls} autoComplete="email" />
              {errors.email ? <span className="mt-1 block text-xs text-destructive">{errors.email.message}</span> : null}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-earth">Password</span>
              <input type="password" {...register("password")} className={inputCls} autoComplete="new-password" />
              {errors.password ? <span className="mt-1 block text-xs text-destructive">{errors.password.message}</span> : null}
            </label>
            <button type="submit" disabled={busy} className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-earth disabled:opacity-60">
              Create account
            </button>
          </form>
          <p className="mt-6 text-sm text-muted-foreground">
            Already have an account? <Link to="/auth/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">Demo build — accounts are stored locally in your browser.</p>
        </div>
      </section>
    </PageShell>
  );
}

const inputCls = "w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary";