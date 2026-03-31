"use client";

const LOGO_FILES = [
  "reebok.png",
  "kickers.png",
  "shoppers stop.png",
  "diadora.png",
  "yaazy.png",
  "bagatt.png",
];

export default function ClientLogos() {
  return (
    <section className="relative py-32 border-b border-border-muted overflow-hidden">
      {/* Background layer with subtle glass effect */}
      <div className="absolute inset-0 bg-secondary/20 backdrop-blur-sm" />
      
      {/* Brand-Coordinated Atmospheric Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[40vw] h-[300px] bg-brand-pink/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40vw] h-[300px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative mx-auto px-4">
        {/* Animated Headline */}
        <div className="flex flex-col items-center mb-20 text-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_var(--brand-cyan)]" />
            <span className="label uppercase tracking-[0.3em] text-text3 text-[10px]">Partnerships</span>
          </div>
          <h2 className="display-sm font-light tracking-tight">
            Associated <em className="italic serif text-text2 opacity-80">Brands</em>
          </h2>
        </div>

        {/* Logo Grid/Row with edge mask */}
        <div 
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-16 md:gap-x-28 transition-all duration-700"
          style={{ 
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
          }}
        >
          {LOGO_FILES.map((file) => (
            <div 
              key={file} 
              className="group relative h-12 md:h-20 w-auto flex items-center justify-center transition-all duration-500 hover:scale-110"
            >
              {/* Subtle hover glow backdrop */}
              <div className="absolute inset-[-40px] bg-white/0 group-hover:bg-brand-cyan/10 blur-3xl rounded-full transition-colors duration-500" />
              
              <img
                src={`/frames/${file}`}
                alt={file.split(".")[0]}
                className="relative h-full w-auto object-contain opacity-70 grayscale brightness-125 contrast-125 group-hover:opacity-100 group-hover:grayscale-0 group-hover:brightness-100 group-hover:contrast-100 transition-all duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
