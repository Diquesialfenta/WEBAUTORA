type CoverSlotProps = {
  title: string;
  genre: string;
  date: string;
  synopsis: string;
};

export default function CoverSlot({ title, genre, date, synopsis }: CoverSlotProps) {
  return (
    <article className="group relative overflow-hidden rounded-3xl bg-card/80 ring-1 ring-inset ring-border shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/40">
      <div className="relative">
        <div className="aspect-[2/3] bg-[radial-gradient(700px_340px_at_50%_20%,hsl(var(--primary)/0.18),transparent)]" />
        <div className="absolute inset-3 rounded-xl border-2 border-dashed border-foreground/10" />
        <div className="absolute inset-0 flex items-end p-3">
          <span className="text-[11px] font-medium text-muted-foreground/90">Portada aquí</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold leading-tight line-clamp-2">{title}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
          <span className="rounded-full bg-secondary px-2 py-0.5 ring-1 ring-inset ring-border">{genre}</span>
          <span className="rounded-full bg-secondary px-2 py-0.5 ring-1 ring-inset ring-border">Publicación: {date}</span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{synopsis}</p>
      </div>
    </article>
  );
}
