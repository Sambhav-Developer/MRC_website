import { MAJOR_CLIENT_NAMES } from "@/data/firmData";

export default function ClientsStrip() {
  return (
    <section className="bg-ivory py-12 sm:py-14 border-b border-border-hair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10.5px] font-semibold tracking-[0.2em] uppercase text-slate-light mb-8">
          Trusted across corporate groups, PSUs &amp; nationalized banks #
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-10 gap-y-5">
          {MAJOR_CLIENT_NAMES.map((name, i) => (
            <span
              key={name}
              className={`text-slate/80 hover:text-accent transition-colors select-none whitespace-nowrap ${
                i % 3 === 0
                  ? "font-editorial text-[19px] sm:text-[21px] font-medium tracking-[-0.01em]"
                  : i % 3 === 1
                  ? "font-sans text-[13.5px] sm:text-[14.5px] font-bold tracking-[0.12em] uppercase"
                  : "font-editorial italic text-[19px] sm:text-[20px] font-normal"
              }`}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
