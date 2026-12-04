export function IndexInvesting() {
  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
      <div className="flex flex-col gap-1">
        <h3
          data-slot="skeuo-label"
          className=" text-muted-foreground text-xs font-medium tracking-widest uppercase"
        >
          Dollar-Cost Averaging
        </h3>
        <p className="text-sm text-muted-foreground">
          A strategy for building wealth over time.
        </p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        <a
          href="#"
          className="underline underline-offset-4 hover:text-primary"
        >
          Over time
        </a>
        , this smooths out the average cost of your investments. When prices
        drop, your fixed amount buys more shares. When prices rise, you buy
        fewer. The result is a lower average cost per share compared to
        lump-sum investing during volatile periods.
      </p>
    </div>
  )
}
