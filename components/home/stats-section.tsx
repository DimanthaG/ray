"use client"

import { Smartphone } from "lucide-react"

const paymentGateways = [
  {
    name: "Visa",
    tag: "Credit / Debit",
    logo: "https://api.iconify.design/logos/visa.svg",
    bg: "bg-white border border-border",
    badge: "Instant Gateway",
  },
  {
    name: "Mastercard",
    tag: "Credit / Debit",
    logo: "https://api.iconify.design/logos/mastercard.svg",
    bg: "bg-white border border-border",
    badge: "Global Cards",
  },
  {
    name: "Stripe",
    tag: "256-Bit Encrypted",
    logo: "https://api.iconify.design/logos/stripe.svg",
    bg: "bg-white border border-border",
    badge: "Secure Processing",
  },
  {
    name: "UnionPay",
    tag: "International",
    inlineSvg: (
      <svg viewBox="0 0 48 32" className="w-8 h-6" aria-hidden="true">
        <rect x="0" y="0" width="16" height="32" rx="3" fill="#E21836" />
        <rect x="16" y="0" width="16" height="32" fill="#00447C" />
        <rect x="32" y="0" width="16" height="32" rx="3" fill="#007B48" />
        <text
          x="24"
          y="21"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="white"
          fontFamily="Arial, sans-serif"
        >
          UP
        </text>
      </svg>
    ),
    bg: "bg-white border border-border",
    badge: "Global Commerce",
  },
  {
    name: "Google Pay",
    tag: "Digital Wallet",
    logo: "https://api.iconify.design/logos/google-pay.svg",
    bg: "bg-white border border-border",
    badge: "One-Tap Checkout",
  },
  {
    name: "Crypto",
    tag: "BTC / ETH / USDT",
    logo: "https://api.iconify.design/logos/bitcoin.svg",
    bg: "bg-white border border-border",
    badge: "Blockchain Secured",
  },
  {
    name: "FriMi",
    tag: "Digital Wallet",
    icon: Smartphone,
    bg: "bg-white text-[#f7523f] border border-border",
    badge: "Local eWallet",
  },
  {
    name: "EZ Cash",
    tag: "Mobile Money",
    icon: Smartphone,
    bg: "bg-[#fcd116] text-[#e2231a]",
    badge: "Local eWallet",
  },
  {
    name: "mCash",
    tag: "Mobile Money",
    icon: Smartphone,
    bg: "bg-[#005baa] text-white",
    badge: "Local eWallet",
  },
]

function GatewayMark({ item }: { item: (typeof paymentGateways)[number] }) {
  return (
    <div className={`p-3 rounded-xl ${item.bg} shrink-0 flex items-center justify-center w-12 h-12`}>
      {item.inlineSvg ? (
        item.inlineSvg
      ) : item.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.logo}
          alt={`${item.name} logo`}
          className="w-6 h-6 object-contain"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none"
          }}
        />
      ) : item.icon ? (
        <item.icon className="w-6 h-6" />
      ) : null}
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="mb-4" aria-labelledby="payment-heading">
      <div className="text-center mb-10 max-w-xl mx-auto space-y-2.5">
        <p className="eyebrow-text">Accepted Payment &amp; Settlement Gateways</p>
        <h2
          id="payment-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-[#000842] tracking-tight"
        >
          Global Payment Methods
        </h2>
        <p className="text-sm text-muted-foreground">
          Seamless international payments, wire transfers, and digital wallets supported for global clients.
        </p>
      </div>

      <div className="relative overflow-hidden w-full max-w-6xl mx-auto py-6 px-4 rounded-2xl border border-border bg-card shadow-editorial">
        <div className="relative flex overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-marquee gap-4 sm:gap-5 whitespace-nowrap shrink-0 py-1.5">
            {[...paymentGateways, ...paymentGateways, ...paymentGateways, ...paymentGateways].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="inline-flex items-center gap-3.5 px-5 py-3.5 rounded-xl bg-background border border-border hover:border-[#000842]/30 transition-colors duration-150 min-w-[205px] sm:min-w-[220px]"
              >
                <GatewayMark item={item} />
                <div className="text-left">
                  <div className="text-sm font-bold text-foreground tracking-tight">{item.name}</div>
                  <div className="text-xs font-semibold text-[#000842]">{item.tag}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{item.badge}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
