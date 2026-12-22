"use client";

import { useState } from "react";
import { HandCoins } from "lucide-react";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";

const PRESETS = [5, 10, 25, 50];

/** Asks for an amount, then sends the donor to Stripe's hosted payment page. */
export function GiveFundDialog() {
  const [amount, setAmount] = useState("10");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value < 1 || value > 10000) {
      setError("Enter an amount between $1 and $10,000.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/api/funds/checkout", {
        method: "POST",
        json: { amount: Math.round(value * 100) / 100 },
      });
      window.location.assign(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the payment");
      setBusy(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button size="xl" />}>
        <HandCoins aria-hidden /> Give fund
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Give fund</DialogTitle>
          <DialogDescription>
            Your gift helps run BloodBridge. You will pay on Stripe&apos;s secure page, and your card details never reach us.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Quick amounts">
            {PRESETS.map((preset) => (
              <Button
                key={preset}
                type="button"
                variant={Number(amount) === preset ? "default" : "outline"}
                onClick={() => setAmount(String(preset))}
              >
                ${preset}
              </Button>
            ))}
          </div>
          <Field label="Amount (USD)">
            <input
              type="number"
              inputMode="decimal"
              min={1}
              max={10000}
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={inputClass}
            />
          </Field>
          <FormError message={error} />
          <Button type="submit" size="xl" disabled={busy}>
            {busy ? "Opening Stripe…" : "Continue to payment"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
