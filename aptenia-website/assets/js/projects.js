/* ==========================================================================
   PROGETTI
   --------------------------------------------------------------------------
   Ogni progetto è un blocco { ... }. Per aggiungerne uno: copia un blocco,
   cambia "slug" (diventa l'indirizzo progetto.html?p=slug), testi e immagini.
   L'ordine dei blocchi è l'ordine in cui appaiono sul sito.

   Campi:
     title     nome del progetto            subtitle  titolo del concept
     category  tipologia                    location  luogo
     year      anno                         services  servizi svolti
     cover     immagine per le liste dei progetti (mostrata in formato 4:3)
     wide      immagine orizzontale in apertura della pagina progetto
     excerpt   breve descrizione per le liste dei progetti
     text      paragrafi di descrizione (testi caricati sul Drive)
     images    galleria, mostrata con le proporzioni originali delle foto:
               { src, alt, size: "full" | "half" } — due "half" consecutive
               vengono affiancate.

   I campi lasciati vuoti ("") non vengono mostrati.
   ========================================================================== */

window.APTENIA_PROJECTS = [
  {
    slug: "musa-lago-di-como",
    title: "MUSA Lago di Como",
    subtitle: "Le Stanze delle Muse",
    category: "Hotel",
    location: "Lago di Como",
    year: "",
    services: ["Brand & Concept Design", "Product Design", "Experience Design"],
    cover: {
      src: "assets/img/progetti/musa/01-shop.jpg",
      alt: "Lo shop di MUSA Lago di Como: parete in metallo nero con mensole illuminate"
    },
    wide: { src: "assets/img/progetti/musa/cover-wide.jpg", alt: "Lo shop di MUSA Lago di Como" },
    excerpt: "Dodici complementi d’arredo originali, uno per ciascuna camera dedicata a una Musa, e uno shop dove gli ospiti portano con sé un frammento dell’esperienza.",
    text: [
      "Il progetto nasce dallo studio dell’identità di Musa e delle figure femminili a cui l’hotel ha scelto di dedicare ciascuna delle sue camere. Un percorso di ricerca volto ad approfondire la storia, la personalità e l’immaginario di ogni Musa, trasformandone gli elementi distintivi in un linguaggio progettuale.",
      "Da questa ricerca prende forma Le Stanze delle Muse, il concept creativo sviluppato da Aptenia per dare a ogni camera un’identità riconoscibile e un legame autentico con la figura che le dà il nome.",
      "Il progetto si traduce nella progettazione e produzione di dodici complementi d’arredo originali, uno per ciascuna stanza. Oggetti concepiti non come semplici elementi decorativi, ma come espressioni tangibili della storia di ogni Musa, capaci di dialogare con gli ambienti e arricchire l’esperienza del soggiorno.",
      "Il concept si estende oltre le camere e trova una sua ulteriore espressione nella creazione di uno shop dedicato all’interno dell’hotel. Uno spazio pensato per raccogliere i prodotti della collezione e permettere agli ospiti di acquistare e portare con sé un frammento dell’esperienza vissuta a MUSA, trasformando il ricordo del soggiorno in un oggetto da custodire."
    ],
    images: [
      { src: "assets/img/progetti/musa/02-scaffale.jpg", alt: "Scaffale illuminato con gli oggetti della collezione tra pareti blu", size: "half" },
      { src: "assets/img/progetti/musa/09-mensola.jpg", alt: "Mensola con opera in metallo e scultura di equilibrista", size: "half" },
      { src: "assets/img/progetti/musa/04-provette-alto.jpg", alt: "Portaprovette in metallo con tappi in sughero, visto dall’alto", size: "full" },
      { src: "assets/img/progetti/musa/03-provette.jpg", alt: "Portaprovette con sali colorati", size: "half" },
      { src: "assets/img/progetti/musa/07-vassoio.jpg", alt: "Vassoio con anelli in metallo nero e specchio anticato", size: "half" },
      { src: "assets/img/progetti/musa/05-calendario.jpg", alt: "Calendario perpetuo in pietra", size: "half" },
      { src: "assets/img/progetti/musa/06-calendario-pietra.jpg", alt: "Dettaglio del calendario perpetuo in travertino", size: "half" },
      { src: "assets/img/progetti/musa/08-anelli.jpg", alt: "Vassoio con anelli in metallo su piano in marmo", size: "half" },
      { src: "assets/img/progetti/musa/10-pannello.jpg", alt: "Pannello in metallo lavorato", size: "half" }
    ]
  },
  {
    slug: "casa-selva",
    title: "Casa Selva",
    subtitle: "L’arte di accogliere",
    category: "Residenza privata",
    location: "Brianza comasca",
    year: "",
    services: ["Brand & Concept Design", "Product & Interior Design"],
    cover: {
      src: "assets/img/progetti/casa-selva/cs-002.jpg",
      alt: "Tavola apparecchiata con complementi in pelle, Casa Selva"
    },
    wide: { src: "assets/img/progetti/casa-selva/cover-wide.jpg", alt: "La tavola di Casa Selva affacciata sul giardino" },
    excerpt: "Una residenza privata nei boschi della Brianza comasca: la tradizione della pelle per la selleria e la ricerca sul colore in un unico linguaggio.",
    text: [
      "Immersa nei boschi della Brianza comasca, Casa Selva è una residenza privata che si trasforma in un luogo di incontro e convivialità. Qui i proprietari accolgono regolarmente amici e ospiti, accomunati dalla passione per il mondo equestre, la caccia sportiva e la vita all’aria aperta.",
      "Aptenia ha sviluppato il progetto partendo dallo studio delle persone, delle loro storie e delle passioni che rendono questa residenza un luogo così particolare. Da un lato, la tradizione familiare del proprietario nella lavorazione artigianale della pelle per la selleria; dall’altro, la sensibilità artistica della moglie e la sua ricerca attraverso il colore.",
      "Due universi distinti, tradotti in un unico linguaggio progettuale attraverso la scelta dei materiali, l’accostamento cromatico e lo studio di forme e dettagli. La pelle, reinterpretata in chiave contemporanea, incontra accenti di colore intensi e inaspettati, creando un contrasto con la naturale essenzialità della pietra e del legno.",
      "Dalla definizione del concept alla progettazione e produzione dei complementi d’arredo, ogni elemento è stato pensato per integrarsi nell’architettura e accompagnare la vita della casa, contribuendo a rendere speciale l’esperienza di chi la abita e di chi vi soggiorna."
    ],
    images: [
      { src: "assets/img/progetti/casa-selva/cs-001.jpg", alt: "La sala da pranzo di Casa Selva tra le ante in legno, affacciata sul giardino", size: "full" },
      { src: "assets/img/progetti/casa-selva/cs-027.jpg", alt: "Vaso in pelle blu con cactus accanto alla libreria", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-094.jpg", alt: "Lo stender in metallo e pelle blu nel corridoio in cemento", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-103.jpg", alt: "Lo stender con accappatoio accanto alla piscina interna", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-092.jpg", alt: "Dettaglio della seduta in pelle blu tra i listelli in legno", size: "half" },
      { src: "assets/img/progetti/casa-selva/04-stender.jpg", alt: "Lo stender su misura in metallo e pelle tra pareti in OSB e parquet", size: "full" },
      { src: "assets/img/progetti/casa-selva/cs-115.jpg", alt: "Vassoio in pelle tortora e verde con due coppe sul bordo della piscina", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-118.jpg", alt: "Aperitivo a bordo piscina sul vassoio in pelle", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-123.jpg", alt: "Sottopiatto in pelle blu con piatto e posate sul mosaico", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-130.jpg", alt: "Sottopiatto in pelle verde e caraffa in vetro", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-137.jpg", alt: "Candele con basi in pelle blu e nera sul piano in cemento", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-col05.jpg", alt: "Ciotole in metallo su base in pelle blu accanto a un rivestimento in legno", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-056.jpg", alt: "Vassoio e candela rivestiti in pelle verde e tortora", size: "half" },
      { src: "assets/img/progetti/casa-selva/cs-083.jpg", alt: "Ganci in metallo con passanti in pelle verde sullo stender", size: "half" }
    ]
  }
];
