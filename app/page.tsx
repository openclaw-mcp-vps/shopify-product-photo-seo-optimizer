export default function Page() {
  const faqs = [
    {
      q: "How does it connect to my Shopify store?",
      a: "You provide a read-only Shopify API key. The app fetches your product images and analyzes them without storing any sensitive data."
    },
    {
      q: "What SEO improvements does it suggest?",
      a: "It checks for missing or generic alt-text, non-descriptive file names, oversized images, and missing structured data — then gives you one-click fixes."
    },
    {
      q: "Can I apply changes in bulk?",
      a: "Yes. After reviewing the recommendations, you can select all or specific products and push the optimized alt-text and metadata back to Shopify in one action."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Shopify SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Optimize Product Photos for{" "}
          <span className="text-[#58a6ff]">Search &amp; Conversion</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Shopify store and get instant SEO scores for every product image — with automated alt-text, file naming, and compression recommendations.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Optimizing — $14/mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required for free trial. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Alt-text generator", "File rename suggestions", "Compression audit", "Bulk apply", "SEO score dashboard", "Shopify API sync"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#8b949e]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$14</p>
          <p className="text-sm text-[#8b949e] mb-6">/month · unlimited products</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Connect unlimited Shopify stores",
              "Automated alt-text via AI",
              "File name SEO recommendations",
              "Image compression audit",
              "Bulk apply changes",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Shopify Product Photo SEO Optimizer. All rights reserved.
      </footer>
    </main>
  );
}
