import { useEffect, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  BadgeEuro,
  Check,
  Clock,
  ExternalLink,
  Home,
  MapPin,
  Moon,
  Phone,
  RectangleHorizontal,
  Sun,
  Wrench,
} from "lucide-react";

type Tab = "home" | "prezzi" | "targa" | "utili" | "dove";

const PHONE = "tel:+390861842859";
const PHONE_LABEL = "0861 842859";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Tulini+Gianni+Centro+Revisioni+Viale+Kennedy+301+Sant%27Egidio+alla+Vibrata";

const TABS: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "prezzi", label: "Prezzi", icon: BadgeEuro },
  { id: "targa", label: "Targa", icon: RectangleHorizontal },
  { id: "utili", label: "Utili", icon: Wrench },
  { id: "dove", label: "Dove", icon: MapPin },
];

const CHECKS = [
  "Freni di servizio e freno di stazionamento",
  "Sterzo, sospensioni e giochi",
  "Pneumatici, cerchi e profondità del battistrada",
  "Luci, indicatori di direzione e orientamento dei fari",
  "Gas di scarico e rumorosità",
  "Telaio, cristalli, cinture, targa e documenti del veicolo",
  "Richiamo airbag Takata, tramite numero di telaio",
];

const PLATE_CHECKS = [
  {
    title: "Presenza e posizione corretta",
    body: "Targa anteriore e posteriore fissate nelle sedi previste, non inclinate né oscillanti.",
  },
  {
    title: "Integrità fisica",
    body: "Supporto non piegato, deformato o danneggiato; caratteri intatti.",
  },
  {
    title: "Leggibilità completa",
    body: "Lettere e numeri chiaramente e integralmente leggibili (niente sporco, fango, neve, adesivi o coperture).",
  },
  {
    title: "Superficie riflettente",
    body: "La targa deve “risplendere” quando viene illuminata (visibile di notte con i fari). Se è opaca o scolorita non va bene.",
  },
  {
    title: "Nessuna alterazione",
    body: "Vietati ritocchi con pennarelli/vernici, adesivi, iscrizioni o manomissioni che creino equivoco.",
  },
  {
    title: "Corrispondenza documenti",
    body: "Targa identica a quella sulla carta di circolazione e associata al telaio.",
  },
];

const FINES = [
  {
    title: "Targa non chiaramente e integralmente leggibile",
    detail:
      "Sporca, usurata, coperta o deformata — art. 102, comma 7 CdS: sanzione amministrativa da 42 a 173 euro.",
  },
  {
    title: "Targa non riflettente",
    detail:
      "O con iscrizioni che confondono l’identificazione — art. 100: da 26 a 102 euro, con possibile ritiro della targa e fermo amministrativo fino a regolarizzazione.",
  },
  {
    title: "Targa non propria o contraffatta",
    detail:
      "Art. 100: da 2.046 a 8.186 euro, più fermo amministrativo (e confisca in caso di reiterazione).",
  },
  {
    title: "Falsificazione, manomissione o alterazione",
    detail:
      "Rilevanza penale (applicano le norme del Codice Penale), oltre a sanzioni accessorie.",
  },
  {
    title: "Mancanza, posizione o installazione non conforme",
    detail:
      "Sanzioni amministrative, generalmente da 87 a 344 euro circa, a seconda della fattispecie.",
  },
];

const TOOLS: { title: string; body: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Richiami di sicurezza",
    body: "Verifica se il veicolo è interessato da un richiamo, airbag Takata compreso.",
    links: [{ label: "Apri UNRAE", href: "https://richiami.unraeservizi.com/" }],
  },
  {
    title: "Presa OBD",
    body: "Dove si trova il connettore diagnostico sul veicolo.",
    links: [
      {
        label: "Apri Klavkarr",
        href: "https://www.klavkarr.com/location-plug-connector-obd.php",
      },
    ],
  },
  {
    title: "Portale dell’automobilista",
    body: "Accesso con SPID per pratiche e dati del veicolo.",
    links: [
      {
        label: "Apri il portale",
        href: "https://www.ilportaledellautomobilista.it/web/portale-automobilista/loginspid",
      },
    ],
  },
  {
    title: "Olio motore",
    body: "Trova il lubrificante giusto per marca e modello.",
    links: [
      { label: "Mobil", href: "https://www.mobil.it/it-it/olio-motore" },
      {
        label: "Shell",
        href: "https://www.shell.it/mobilita/oli-motore-e-lubrificanti-shell/lubematch.html",
      },
      { label: "Motul", href: "https://www.motul.com/it-IT/lubricants" },
      { label: "Eni", href: "https://oilproducts.eni.com/it_IT/lube-finder" },
    ],
  },
  {
    title: "Filtri",
    body: "Catalogo filtri aria, olio e abitacolo.",
    links: [{ label: "Apri Mann Filter", href: "https://www.mann-filter.com/it-it.html" }],
  },
  {
    title: "Batterie",
    body: "Cerca la batteria compatibile con il veicolo.",
    links: [
      {
        label: "Apri Varta",
        href: "https://www.varta-automotive.com/it-it/cercatore-di-batterie",
      },
    ],
  },
];

export function CentroApp() {
  const [tab, setTab] = useState<Tab>("home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  function select(next: Tab) {
    setTab(next);
    window.scrollTo(0, 0);
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") !== "dark";
    if (next) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="sticky top-0 z-30">
        <div className="flex items-center gap-3 bg-navy px-4 py-3 text-navy-ink">
          <span className="size-3 shrink-0 rounded-sm bg-accent" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-xl leading-none">Tulini</p>
            <p className="truncate text-xs tracking-wide text-gold">Centro Revisioni</p>
          </div>
          <a
            href={PHONE}
            className="grid size-11 place-items-center rounded-full bg-accent text-accent-ink"
            aria-label={`Chiama ${PHONE_LABEL}`}
          >
            <Phone className="size-5" />
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-11 place-items-center rounded-full border border-navy-ink/20"
            aria-label={dark ? "Tema chiaro" : "Tema scuro"}
          >
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
        </div>
        <nav className="hidden border-b border-line bg-surface md:flex" aria-label="Sezioni">
          {TABS.map((item) => (
            <TabButton key={item.id} item={item} active={tab === item.id} onSelect={select} wide />
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl pb-28 md:pb-16">
        {tab === "home" && <HomeScreen onSelect={select} />}
        {tab === "prezzi" && <PrezziScreen />}
        {tab === "targa" && <TargaScreen />}
        {tab === "utili" && <UtiliScreen />}
        {tab === "dove" && <DoveScreen />}
      </main>

      <nav
        className="dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface md:hidden"
        aria-label="Sezioni"
      >
        <div className="grid grid-cols-5">
          {TABS.map((item) => (
            <TabButton key={item.id} item={item} active={tab === item.id} onSelect={select} />
          ))}
        </div>
      </nav>
    </div>
  );
}

function TabButton({
  item,
  active,
  onSelect,
  wide,
}: {
  item: (typeof TABS)[number];
  active: boolean;
  onSelect: (id: Tab) => void;
  wide?: boolean;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-current={active ? "page" : undefined}
      className={`flex items-center justify-center gap-2 text-xs font-semibold ${
        wide ? "h-12 flex-1 px-3" : "min-h-16 flex-col gap-1 py-2"
      } ${active ? "text-accent-text" : "text-muted"}`}
    >
      <Icon className="size-5" strokeWidth={active ? 2.4 : 1.8} />
      {item.label}
    </button>
  );
}

function HomeScreen({ onSelect }: { onSelect: (id: Tab) => void }) {
  return (
    <>
      <section className="px-4 pt-6">
        <p className="text-xs font-semibold tracking-widest text-accent-text uppercase">
          Officina autorizzata alla revisione
        </p>
        <h1 className="mt-2 text-4xl leading-[1.05] md:text-5xl">
          Revisione auto, senza giri a vuoto.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Controlliamo il veicolo secondo la procedura ministeriale e registriamo l’esito. Porta la
          carta di circolazione e, se puoi, prenota: così non aspetti in officina.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={PHONE}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-accent-ink"
          >
            <Phone className="size-4" />
            Chiama {PHONE_LABEL}
          </a>
          <button
            type="button"
            onClick={() => onSelect("dove")}
            className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-5 font-semibold"
          >
            Orari e indirizzo
          </button>
        </div>
        <p className="mt-4 text-sm text-muted">
          Sant'Egidio alla Vibrata (TE) · Viale Kennedy, 301
        </p>
      </section>

      <figure className="mt-6">
        <img
          src="/photos/centro.jpg"
          alt="Ingresso del centro revisioni Tulini, capannone bianco con portone blu"
          className="block max-h-[28rem] w-full object-cover"
        />
      </figure>

      <section className="mx-4 -mt-6 rounded-lg bg-navy p-5 text-navy-ink">
        <p className="text-xs font-semibold tracking-widest text-gold uppercase">Cosa portare</p>
        <ul className="mt-3 space-y-2">
          <li>Carta di circolazione</li>
          <li>Il veicolo in condizioni di circolare</li>
          <li>Eventuale prenotazione</li>
        </ul>
        <p className="mt-4 text-sm text-gold">
          Auto, moto, ciclomotori e veicoli fino a 3.500 kg.
        </p>
      </section>

      <Section title="Cosa facciamo">
        <div className="grid gap-3 md:grid-cols-3">
          <Card
            title="Revisione ministeriale"
            body="Controllo periodico obbligatorio, con esito registrato e annotazione sulla carta di circolazione."
          />
          <Card
            title="Pre-revisione"
            body="Un controllo prima della prova ufficiale, utile se hai dubbi su freni, luci o gas di scarico."
          />
          <Card
            title="Auto, moto e leggeri"
            body="Autovetture, motoveicoli, ciclomotori e veicoli per trasporto cose fino a 3.500 kg."
          />
        </div>
      </Section>

      <Section title="Come funziona" alt>
        <ol className="space-y-4">
          {[
            ["Prenoti.", "Telefona e indica targa e tipo di veicolo."],
            ["Ti presenti.", "Con la carta di circolazione, all’orario concordato."],
            ["Controlliamo.", "Prove su banco, luci, emissioni e verifica visiva."],
            [
              "Esito.",
              "Se è regolare, la revisione viene registrata. Se qualcosa non passa, ti diciamo cosa sistemare e quando ripresentarti.",
            ],
          ].map(([title, body], i) => (
            <li key={title} className="flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-semibold text-navy-ink">
                {i + 1}
              </span>
              <p>
                <strong>{title}</strong> {body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Quando farla">
        <div className="grid gap-3 md:grid-cols-2">
          <Card
            title="Prima revisione"
            body="Per le auto private, entro la fine del mese di prima immatricolazione, quattro anni dopo. Conta la data sulla carta di circolazione, non quella di acquisto."
          />
          <Card
            title="Poi ogni 2 anni"
            body="Le revisioni successive vanno fatte ogni due anni, entro il mese dell’ultima revisione. Taxi, NCC e alcuni veicoli pesanti hanno scadenza annuale."
          />
        </div>
        <p className="mt-4 text-sm text-muted">
          Scadenze indicate dal Ministero delle infrastrutture e dei trasporti per autovetture e
          veicoli fino a 3.500 kg. Per i casi particolari conviene controllare la carta di
          circolazione.
        </p>
      </Section>

      <Section title="In officina">
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSelect("prezzi")}
            className="rounded-lg border border-line bg-surface p-4 text-left"
          >
            <BadgeEuro className="size-5 text-accent" />
            <p className="mt-2 font-semibold">Listino e controlli</p>
            <p className="mt-1 text-sm text-muted">Revisione a 79 euro, prove su banco a piastre.</p>
          </button>
          <button
            type="button"
            onClick={() => onSelect("targa")}
            className="rounded-lg border border-line bg-surface p-4 text-left"
          >
            <RectangleHorizontal className="size-5 text-accent" />
            <p className="mt-2 font-semibold">Controllo targa</p>
            <p className="mt-1 text-sm text-muted">
              Riflettente, leggibile, a norma: cosa può far respingere la prova.
            </p>
          </button>
        </div>
      </Section>
      <SiteFooter />
    </>
  );
}

function PrezziScreen() {
  return (
    <>
      <Section title="Listino prezzi">
        <article className="rounded-lg border-2 border-accent bg-surface px-5 py-6 text-center">
          <h3 className="text-lg font-semibold">Revisione ministeriale</h3>
          <p className="mt-2 font-display text-6xl leading-none text-accent">€ 79</p>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Prezzo per autovetture e veicoli fino a 3.500 kg. Include tutti i controlli previsti
            dalla normativa (freni, luci, emissioni, telaio, targa, documenti).
          </p>
          <a
            href={PHONE}
            className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-accent-ink"
          >
            <Phone className="size-4" />
            Prenota al telefono
          </a>
          <p className="mt-3 text-sm text-muted">Prenota telefonicamente per evitare attese.</p>
        </article>
        <p className="mt-4 text-sm text-muted">
          Prezzo aggiornato. Per moto, ciclomotori o veicoli particolari contattaci per conferma.
        </p>
      </Section>

      <Section title="Cosa viene controllato" alt>
        <p className="text-muted">
          La revisione non è un tagliando. È un controllo di sicurezza e di emissioni, con prove su
          banco e verifiche visive.
        </p>
        <ul className="mt-4 space-y-3">
          {CHECKS.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Prova freni a piastre">
        <p className="text-muted">
          Nel centro la prova dei freni avviene su banco a piastre, in modo dinamico: il veicolo
          passa sulle piastre a circa 7 km/h e l’impianto misura la forza frenante.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <figure>
            <img
              src="/photos/banco-piastre.jpg"
              alt="Banco freni a piastre del centro revisioni"
              className="block w-full rounded-lg"
            />
            <figcaption className="mt-2 text-sm text-muted">
              Banco freni a piastre. La prova avviene dinamicamente a 7 km/h.
            </figcaption>
          </figure>
          <figure>
            <img
              src="/photos/prova-freni.jpg"
              alt="Veicolo sul banco freni a piastre"
              className="block w-full rounded-lg"
            />
            <figcaption className="mt-2 text-sm text-muted">
              Il veicolo sale sulle piastre per la verifica dei freni.
            </figcaption>
          </figure>
        </div>
        <p className="mt-4">
          Non è un controllo a veicolo fermo sui rulli. Si frena mentre si avanza a bassa velocità:
          così si misura l’efficienza dei freni di servizio e del freno di stazionamento nelle
          condizioni della prova ufficiale.
        </p>
      </Section>
      <SiteFooter />
    </>
  );
}

function TargaScreen() {
  return (
    <>
      <Section title="Targa: caratteristiche e controlli in revisione">
        <p className="text-muted">
          Durante la revisione la targa serve a identificare il veicolo (insieme al numero di
          telaio). Deve essere conforme al Codice della Strada, integra, leggibile e correttamente
          installata. Una targa non a norma può impedire il superamento della revisione o
          comportare sanzioni.
        </p>

        <h3 className="mt-6 text-lg font-semibold">Caratteristiche principali (autovetture)</h3>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed md:text-base">
          <li>
            <strong>Formato attuale</strong> (dal 1994): combinazione alfanumerica{" "}
            <strong>AA 000 AA</strong> (due lettere, tre numeri, due lettere). Fondo bianco
            riflettente con caratteri neri.
          </li>
          <li>
            <strong>Dimensioni</strong>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              <li>Anteriore: 360 × 110 mm</li>
              <li>Posteriore standard (una riga): 520 × 110 mm</li>
              <li>Posteriore a due righe: 297 × 214 mm (quando lo spazio non consente la standard)</li>
            </ul>
          </li>
          <li>
            <strong>Bande blu</strong>: a sinistra con stelle dell’UE e lettera “I”; a destra
            opzionale (anno di immatricolazione e/o sigla provincia).
          </li>
          <li>
            <strong>Materiale riflettente</strong>: la superficie deve “risplendere” quando viene
            illuminata (es. dai fari di un’altra auto di notte). Non basta che sia bianca: deve
            essere <strong>riflettente</strong>.
          </li>
          <li>
            <strong>Installazione</strong>: fissata in modo stabile nelle sedi predisposte dal
            costruttore, non inclinata, non oscillante, non coperta (nemmeno parzialmente da
            accessori, portabici, gancio traino, pellicole, adesivi, sporco, fango o neve).
          </li>
          <li>
            <strong>Leggibilità</strong>: i dati devono essere sempre{" "}
            <strong>chiaramente e integralmente leggibili</strong> (art. 102 CdS).
          </li>
        </ul>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-lg border border-line bg-surface">
            <img
              src="/photos/targa-riflettente.jpg"
              alt="Targa riflettente: superficie lucida che risplende con la luce dei fari"
              className="block w-full"
            />
            <figcaption className="px-3 py-2 text-center text-sm font-semibold">
              Riflettente — risplende
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-lg border border-line bg-surface">
            <img
              src="/photos/targa-non-riflettente.jpg"
              alt="Targa non riflettente: superficie opaca, scolorita e deteriorata"
              className="block w-full"
            />
            <figcaption className="px-3 py-2 text-center text-sm font-semibold">
              Non riflettente — opaca / scolorita
            </figcaption>
          </figure>
        </div>

        <div className="mt-5 border-l-4 border-navy bg-surface px-4 py-4">
          <h3 className="text-base font-semibold">Come verificare se è riflettente anche di giorno</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed md:text-base">
            <li>
              <strong>Torcia del telefono</strong>: illumina la targa di sbieco (a 20–40 cm). Se
              risplende con un bagliore bianco è a posto; se resta opaca non va bene.
            </li>
            <li>
              <strong>Luce del sole</strong>: inclina leggermente la testa o l’auto e guarda se la
              targa “lampeggia” quando la luce la colpisce di traverso.
            </li>
            <li>
              <strong>Confronto</strong>: confronta con una targa nuova vicina. La differenza si
              nota subito.
            </li>
          </ul>
        </div>
      </Section>

      <Section title="Prima della revisione" alt>
        <div className="border-l-4 border-accent bg-warn-bg px-4 py-4">
          <div className="flex gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" />
            <p className="font-semibold text-accent-text">
              Verifica questi punti: se uno non è rispettato, la revisione può essere respinta.
            </p>
          </div>
          <ul className="mt-4 space-y-3">
            {PLATE_CHECKS.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span className="text-muted"> — {item.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4">
          Se la targa è deteriorata al punto da non essere più leggibile o non riflettente, richiedi
          prima la reimmatricolazione. Non “ritoccare” lettere e numeri: è alterazione.
        </p>
      </Section>

      <Section title="Sanzioni principali">
        <ul className="space-y-4">
          {FINES.map((item) => (
            <li key={item.title} className="rounded-lg border border-line bg-surface p-4">
              <p className="font-semibold">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Gli importi delle sanzioni amministrative sono soggetti ad aggiornamenti periodici. I
          riferimenti principali sono gli articoli 100 e 102 del Codice della Strada. Per la
          sostituzione della targa rivolgiti alla Motorizzazione Civile o a un’agenzia autorizzata
          (costo indicativo della pratica intorno ai 200 euro, salvo difetti di fabbricazione che
          possono essere gratuiti).
        </p>
      </Section>
      <SiteFooter />
    </>
  );
}

function UtiliScreen() {
  return (
    <>
      <Section title="Strumenti utili">
        <p className="text-muted">
          Link per verificare oli, filtri, batterie, posizione presa OBD e pratiche del veicolo.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {TOOLS.map((tool) => (
            <article key={tool.title} className="rounded-lg border border-line bg-surface p-4">
              <h3 className="font-semibold">{tool.title}</h3>
              <p className="mt-1 text-sm text-muted">{tool.body}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tool.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-navy px-3 text-sm font-semibold text-navy-ink"
                  >
                    {link.label}
                    <ExternalLink className="size-3.5" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>
      <SiteFooter />
    </>
  );
}

function DoveScreen() {
  return (
    <>
      <Section title="Dove siamo">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-navy p-5 text-navy-ink">
            <p className="font-display text-2xl leading-tight">Tulini Gianni Centro Revisioni</p>
            <p className="mt-3">
              Viale Kennedy, 301
              <br />
              64016 Sant'Egidio alla Vibrata (TE)
            </p>
            <a href={PHONE} className="mt-3 inline-flex items-center gap-2 font-semibold text-gold">
              <Phone className="size-4" />
              {PHONE_LABEL}
            </a>
            <div className="mt-4 flex gap-2 text-sm">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
              <p>
                Lunedì–venerdì 8:30–12:30 e 15:00–18:15
                <br />
                Sabato e domenica chiuso
              </p>
            </div>
            <p className="mt-4 text-sm text-gold">
              L’ingresso è sulla strada tra Sant’Egidio alla Vibrata e Garrufo, segnalato dal
              cartello Autofficina Centro Revisioni.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={PHONE}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 font-semibold text-accent-ink"
              >
                <Phone className="size-4" />
                Chiama
              </a>
              <a
                href={MAPS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-navy-ink/30 px-4 font-semibold"
              >
                <MapPin className="size-4" />
                Apri la mappa
              </a>
            </div>
          </div>
          <figure>
            <img
              src="/photos/dove.jpg"
              alt="Indicazioni per raggiungere il centro: da Sant'Egidio alla Vibrata e da Garrufo"
              className="block w-full rounded-lg"
            />
          </figure>
        </div>
      </Section>
      <SiteFooter />
    </>
  );
}

function Section({
  title,
  children,
  alt,
}: {
  title: string;
  children: ReactNode;
  alt?: boolean;
}) {
  return (
    <section className={`px-4 py-7 ${alt ? "border-y border-line bg-surface" : ""}`}>
      <h2 className="text-3xl leading-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
    </article>
  );
}

function SiteFooter() {
  return (
    <footer className="px-4 pb-6 text-center text-sm text-muted">
      Tulini Gianni Centro Revisioni · Viale Kennedy 301, Sant'Egidio alla Vibrata · {PHONE_LABEL}
      <br />
      <a
        href="https://www.centrorevisioni.net/"
        className="mt-1 inline-block font-semibold text-accent-text"
      >
        centrorevisioni.net
      </a>
    </footer>
  );
}
