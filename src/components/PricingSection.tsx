"use client";

import React, { useEffect, useState } from "react";
import { Check, Globe } from "lucide-react";

type CurrencyCode = "USD" | "INR" | "GBP" | "EUR" | "AED" | "AUD" | "CAD" | "SGD";

interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  prices: Record<string, string>;
}

const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: "USD",
    label: "USD ($)",
    prices: {
      starter: "Starting from $249*",
      growth: "Starting from $599*",
      automation: "Starting from $299*",
      branding: "Starting from $199*",
    },
  },
  INR: {
    code: "INR",
    label: "INR (₹)",
    prices: {
      starter: "Starting from ₹18,000*",
      growth: "Starting from ₹45,000*",
      automation: "Starting from ₹25,000*",
      branding: "Starting from ₹15,000*",
    },
  },
  GBP: {
    code: "GBP",
    label: "GBP (£)",
    prices: {
      starter: "Starting from £199*",
      growth: "Starting from £479*",
      automation: "Starting from £239*",
      branding: "Starting from £159*",
    },
  },
  EUR: {
    code: "EUR",
    label: "EUR (€)",
    prices: {
      starter: "Starting from €229*",
      growth: "Starting from €549*",
      automation: "Starting from €279*",
      branding: "Starting from €185*",
    },
  },
  AED: {
    code: "AED",
    label: "AED",
    prices: {
      starter: "Starting from AED 899*",
      growth: "Starting from AED 2,199*",
      automation: "Starting from AED 1,099*",
      branding: "Starting from AED 729*",
    },
  },
  AUD: {
    code: "AUD",
    label: "AUD (A$)",
    prices: {
      starter: "Starting from A$379*",
      growth: "Starting from A$899*",
      automation: "Starting from A$449*",
      branding: "Starting from A$299*",
    },
  },
  CAD: {
    code: "CAD",
    label: "CAD (C$)",
    prices: {
      starter: "Starting from C$339*",
      growth: "Starting from C$819*",
      automation: "Starting from C$409*",
      branding: "Starting from C$269*",
    },
  },
  SGD: {
    code: "SGD",
    label: "SGD (S$)",
    prices: {
      starter: "Starting from S$329*",
      growth: "Starting from S$799*",
      automation: "Starting from S$399*",
      branding: "Starting from S$269*",
    },
  },
};

function detectCurrencyFromBrowser(): CurrencyCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta" || lang === "en-in" || lang === "hi-in") {
      return "INR";
    }
    if (tz === "Europe/London" || lang === "en-gb") {
      return "GBP";
    }
    if (
      tz.startsWith("Asia/Dubai") ||
      tz.startsWith("Asia/Abu_Dhabi") ||
      tz === "Asia/Riyadh" ||
      tz === "Asia/Qatar"
    ) {
      return "AED";
    }
    if (tz.startsWith("Australia/")) {
      return "AUD";
    }
    if (
      tz === "America/Toronto" ||
      tz === "America/Vancouver" ||
      tz === "America/Montreal" ||
      tz === "America/Edmonton" ||
      lang === "en-ca"
    ) {
      return "CAD";
    }
    if (tz === "Asia/Singapore" || lang === "en-sg") {
      return "SGD";
    }
    if (
      tz.startsWith("Europe/Berlin") ||
      tz.startsWith("Europe/Paris") ||
      tz.startsWith("Europe/Amsterdam") ||
      tz.startsWith("Europe/Madrid") ||
      tz.startsWith("Europe/Rome") ||
      tz.startsWith("Europe/Vienna") ||
      tz.startsWith("Europe/Brussels") ||
      tz.startsWith("Europe/Dublin") ||
      tz.startsWith("Europe/Lisbon")
    ) {
      return "EUR";
    }
  } catch {
    // Fallback to USD
  }
  return "USD";
}

interface Plan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  timeline: string;
  features: string[];
  cta: string;
  popular: boolean;
}

interface PricingSectionProps {
  label: string;
  subheading: string;
  plans: Plan[];
}

const SELECTABLE_CURRENCIES: CurrencyCode[] = ["USD", "INR", "GBP", "EUR", "AED"];

export default function PricingSection({ label, subheading, plans }: PricingSectionProps) {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  useEffect(() => {
    setCurrency(detectCurrencyFromBrowser());
  }, []);

  const activeConfig = CURRENCIES[currency];

  return (
    <section className="py-12 sm:py-16 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-primary tracking-widest uppercase block mb-1">
              {label}
            </span>
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Clear Estimates. Zero Agency Markup.
            </h2>
            <p className="text-xs text-muted-foreground mt-1 max-w-xl">
              {subheading}
            </p>
          </div>

          {/* Auto-detected currency + quick switcher */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground mr-1">
              <Globe className="w-3 h-3 text-primary" />
              <span>Region:</span>
            </span>
            {SELECTABLE_CURRENCIES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2 py-1 rounded-sm font-mono text-[10px] border transition-colors ${
                  currency === code
                    ? "border-primary bg-primary/15 text-primary font-bold"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan) => {
            const displayPrice = activeConfig.prices[plan.id] ?? plan.price;
            return (
              <div
                key={plan.id}
                className={`p-5 rounded-sm border flex flex-col justify-between transition-all ${
                  plan.popular ? "border-primary bg-primary/5" : "border-border bg-card/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-bold text-foreground">{plan.name}</h3>
                    {plan.popular && (
                      <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-bold uppercase">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-lg sm:text-xl font-extrabold text-foreground mb-1">
                    {displayPrice}
                  </p>
                  <p className="font-mono text-[10px] text-primary mb-4">{plan.timeline}</p>

                  <ul className="space-y-1.5 mb-6 border-t border-border/60 pt-3">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/919315569638?text=${encodeURIComponent(
                    `Hello Tushar Labs, I am interested in ${plan.name} (${displayPrice}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2 text-center text-xs font-mono font-semibold rounded-sm transition-all ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {plan.cta || "Book Slot →"}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
