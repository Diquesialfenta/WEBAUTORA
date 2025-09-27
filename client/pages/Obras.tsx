import CoverSlot from "@/components/obras/CoverSlot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES = [
  { id: "historica", label: "Romántica histórica" },
  { id: "suspense", label: "Romántica suspense" },
  { id: "contemporanea", label: "Romántica contemporánea" },
] as const;

type Item = { title: string; genre: string; date: string; synopsis: string };

const DATA: Record<(typeof CATEGORIES)[number]["id"], Item[]> = {
  historica: [
    { title: "Juramentos bajo estrellas", genre: "Romántica histórica", date: "2016-05-01", synopsis: "Una promesa susurrada en otra época los une más allá del deber. Entre bailes, cartas y un secreto que podría cambiar líneas, dos almas se desafían al destino." },
    { title: "Cartas a medianoche", genre: "Romántica histórica", date: "2017-10-12", synopsis: "Un intercambio de cartas despierta un amor prohibido. Cuando el pasado sale a la luz, el honor y la lealtad tiemblan." },
    { title: "La dama del río", genre: "Romántica histórica", date: "2018-03-27", synopsis: "Una joven salva a un desconocido de las aguas y encuentra un legado que la vincula a un linaje olvidado." },
    { title: "El vals de 1834", genre: "Romántica histórica", date: "2019-11-08", synopsis: "En un salón iluminado por candelabros, dos miradas cambian la coreografía de toda una vida." },
    { title: "La promesa de Varsovia", genre: "Romántica histórica", date: "2021-02-14", synopsis: "Guerra, huida y un juramento que atraviesa fronteras para sobrevivir al invierno." },
    { title: "El guardián del salón", genre: "Romántica histórica", date: "2022-09-05", synopsis: "El hombre que observa desde la puerta esconde el secreto que puede liberar —o romper— un corazón." },
  ],
  suspense: [
    { title: "El eco de la llave", genre: "Romántica suspense", date: "2018-06-09", synopsis: "Una llave encontrada abre una puerta que nadie recuerda. Entre sospechas y silencios, dos desconocidos corren contra el reloj." },
    { title: "La última habitación", genre: "Romántica suspense", date: "2019-01-22", synopsis: "Un hotel costero, una desaparición y un pacto que no admite testigos." },
    { title: "Silencio de cristal", genre: "Romántica suspense", date: "2020-07-17", synopsis: "El caso que hizo quebrarse a la detective vuelve con un nombre nuevo... y una segunda oportunidad." },
    { title: "Bajo juramento", genre: "Romántica suspense", date: "2021-12-02", synopsis: "Entre declaraciones y medias verdades, el amor se convierte en la única coartada creíble." },
    { title: "La sombra en el muelle", genre: "Romántica suspense", date: "2023-04-11", synopsis: "Un puerto envuelto en niebla, pasos a medianoche y un pasado que emerge del agua." },
    { title: "Nudo ciego", genre: "Romántica suspense", date: "2024-08-30", synopsis: "Cuando todo parece atado, una hebra suelta revela el crimen perfecto... y el sentimiento que lo deshace." },
  ],
  contemporanea: [
    { title: "Neón y lluvia", genre: "Romántica contemporánea", date: "2017-04-05", synopsis: "Dos extraños se encuentran bajo un toldo en mitad de una tormenta. La ciudad brilla; sus historias, también." },
    { title: "La ciudad que no duerme", genre: "Romántica contemporánea", date: "2018-09-20", synopsis: "Ambiciones cruzadas, un ascensor detenido y la conversación que cambia una década." },
    { title: "Besos con café", genre: "Romántica contemporánea", date: "2019-02-14", synopsis: "Entre recetas y playlists compartidas, el amor aprende a hervir a fuego lento." },
    { title: "Coordenadas de tu nombre", genre: "Romántica contemporánea", date: "2020-10-10", synopsis: "Un mapa, cuatro ciudades y una decisión que no cabe en un billete de avión." },
    { title: "Verano en Lisboa", genre: "Romántica contemporánea", date: "2022-06-21", synopsis: "Fados, miradores y una promesa hecha con sal en la piel." },
    { title: "Cuarenta latidos", genre: "Romántica contemporánea", date: "2023-03-03", synopsis: "Una carrera contrarreloj hacia el aeropuerto y un mensaje de voz que por fin dice la verdad." },
  ],
};

export default function Obras() {
  return (
    <div>
      <PageHero />

      <section className="container py-10 md:py-16">
        <Tabs defaultValue="historica" className="w-full">
          <TabsList className="bg-secondary/60 ring-1 ring-inset ring-border/80">
            {CATEGORIES.map((c) => (
              <TabsTrigger
                key={c.id}
                value={c.id}
                className="data-[state=active]:bg-background data-[state=active]:text-foreground rounded-full px-4 py-2 text-sm transition-all data-[state=active]:shadow-sm"
              >
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {CATEGORIES.map((c) => (
            <TabsContent
              key={c.id}
              value={c.id}
              className="animate-in fade-in-50 slide-in-from-bottom-2 duration-300"
            >
              <Category title={c.label} items={DATA[c.id]} />
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}

function PageHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_30%_10%,hsl(var(--primary)/0.22),transparent)]" />
      </div>
      <div className="container py-12 md:py-16">
        <h1 className="font-brand text-4xl sm:text-5xl">Explorar obras</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Tres caminos, una misma promesa: historias que golpean y acarician a la vez. Elige una categoría y descubre títulos; las portadas podrás agregarlas después.
        </p>
      </div>
    </section>
  );
}

function Category({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <div className="mt-6 flex items-center justify-between">
        <h2 className="font-brand text-2xl md:text-3xl">{title}</h2>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground ring-1 ring-inset ring-border">
          6 portadas
        </span>
      </div>
      <div className="mt-6 grid gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <CoverSlot key={`${title}-${i}`} title={it.title} genre={it.genre} date={it.date} synopsis={it.synopsis} />
        ))}
      </div>
    </div>
  );
}
