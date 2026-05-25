import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Mock database in-memory for server and client side fallback
interface MockDB {
  inscriptions_gala: any[];
  inscriptions_jpo: any[];
  demandes_caravane: any[];
  newsletter: any[];
  articles: any[];
}

// Check if we are running in browser context
const isBrowser = typeof window !== "undefined";

const defaultArticles = [
  {
    id: "art-1",
    titre: "Partenariat d'excellence: Fondation Horizon × KTE",
    slug: "partenariat-fondation-horizon-kte",
    excerpt: "La Fondation Horizon s'allie avec Kimia Events Team pour financer 10 bourses d'études complètes pour l'année universitaire 2026-2027.",
    contenu: "C'est officiel ! Kimia Events Team et la prestigieuse Fondation Horizon ont signé un partenariat historique ce 04 Avril 2026 à Pointe-Noire. Cette alliance stratégique vise à soutenir l'excellence académique des jeunes de Pointe-Noire en finançant l'intégralité des frais de scolarité de nos 10 lauréats du Gala des Bacheliers. KTE continue de bâtir des ponts solides entre tes rêves et la réalité.",
    categorie: "Partenariats",
    image_url: "/placeholder-horizon.webp",
    published: true,
    created_at: new Date("2026-04-04").toISOString(),
  },
  {
    id: "art-2",
    titre: "Bilan du Gala des Bacheliers - Édition 3 (2024)",
    slug: "bilan-gala-des-bacheliers-edition-3",
    excerpt: "Retour en images et en chiffres sur la troisième édition du Gala qui a réuni plus de 450 bacheliers de la République du Congo.",
    contenu: "Une ambiance majestueuse, des bacheliers élégants et surtout, 8 bourses d'études octroyées en direct. L'édition 3 du Gala des Bacheliers a marqué les esprits. Les lauréats témoignent de l'impact de cet accompagnement dans leur entrée dans la vie universitaire. Félicitations à tous les participants !",
    categorie: "Gala",
    image_url: "/placeholder-gdb3.webp",
    published: true,
    created_at: new Date("2024-08-15").toISOString(),
  },
  {
    id: "art-3",
    titre: "La Caravane KTE fait escale à Mvou-Mvou",
    slug: "caravane-kte-mvou-mvou",
    excerpt: "Plus de 1200 élèves des lycées publics et privés de l'arrondissement 3 Mvou-Mvou ont bénéficié de nos ateliers d'orientation gratuits.",
    contenu: "Le samedi 8 Février 2026, l'équipe mobile de KTE s'est installée dans l'arrondissement 3 de Pointe-Noire. Au programme: ateliers sur le choix de filières, présentation des métiers d'avenir, et entretiens d'orientation personnalisés. Un grand merci à la Mairie de Mvou-Mvou et aux proviseurs partenaires pour leur accueil !",
    categorie: "Caravane",
    image_url: "/placeholder-mvoumvou.webp",
    published: true,
    created_at: new Date("2026-02-08").toISOString(),
  },
  {
    id: "art-4",
    titre: "Bourses Hilaire Mounthault 2026 : Inscris-toi !",
    slug: "bourses-hilaire-mounthault-2026",
    excerpt: "Le programme spécial de bourses académiques en partenariat avec la famille Hilaire Mounthault est ouvert aux bacheliers de Pointe-Noire.",
    contenu: "Nouvelle opportunité en or pour la jeunesse congolaise. Les candidatures pour les Bourses d'études Hilaire Mounthault sont officiellement lancées. Ce programme offre une prise en charge complète pour des formations spécialisées en Business, Management et Sciences. Dépose ton dossier avant fin mai !",
    categorie: "Partenariats",
    image_url: "/placeholder-mounthault.webp",
    published: true,
    created_at: new Date("2026-04-12").toISOString(),
  }
];

const getLocalStorageDB = (): MockDB => {
  if (!isBrowser) {
    return {
      inscriptions_gala: [],
      inscriptions_jpo: [],
      demandes_caravane: [],
      newsletter: [],
      articles: defaultArticles,
    };
  }
  const db = localStorage.getItem("kte_mock_db");
  if (db) {
    try {
      const parsed = JSON.parse(db);
      if (!parsed.articles || parsed.articles.length === 0) {
        parsed.articles = defaultArticles;
      }
      return parsed;
    } catch {
      // Reset
    }
  }
  const initialDb = {
    inscriptions_gala: [
      {
        id: "gala-1",
        nom: "Grace Mavoungou",
        email: "grace.mav@gmail.com",
        telephone: "+242 06 912 3456",
        type_pass: "vip",
        lycee: "Lycée Victor Augagneur",
        statut: "Approuvé",
        created_at: new Date("2026-05-20").toISOString(),
      },
      {
        id: "gala-2",
        nom: "Davy Makosso",
        email: "dmakosso@outlook.com",
        telephone: "+242 05 567 8901",
        type_pass: "bachelier",
        lycee: "Lycée Chaminade",
        statut: "En attente",
        created_at: new Date("2026-05-24").toISOString(),
      }
    ],
    inscriptions_jpo: [
      {
        id: "jpo-1",
        nom: "Sarah Taty",
        email: "sarahtaty@gmail.com",
        telephone: "+242 05 444 5566",
        pole: "tech",
        session: "Matin (09h - 12h)",
        lycee: "Lycée de la Révolution",
        classe: "Terminale D",
        source: "Facebook",
        statut: "Approuvé",
        created_at: new Date("2026-05-22").toISOString(),
      },
      {
        id: "jpo-2",
        nom: "Marc Loussou",
        email: "marclouss@gmail.com",
        telephone: "+242 06 777 8888",
        pole: "sante",
        session: "Après-midi (14h - 17h)",
        lycee: "Lycée Technique",
        classe: "Terminale C",
        source: "Bouche à oreille",
        statut: "En attente",
        created_at: new Date("2026-05-23").toISOString(),
      }
    ],
    demandes_caravane: [
      {
        id: "car-1",
        lycee: "Lycée Victor Augagneur",
        arrondissement: "Arrond. 3",
        responsable: "M. Jean-Paul Balossa (Proviseur)",
        telephone: "+242 05 555 4433",
        email: "jp.balossa@gmail.com",
        nb_eleves: 850,
        message: "Nous souhaiterions vivement accueillir la Caravane KTE pour orienter nos élèves de Terminale avant les épreuves du Baccalauréat.",
        statut: "Approuvé",
        created_at: new Date("2026-05-18").toISOString(),
      }
    ],
    newsletter: [
      { id: "news-1", email: "contact@lumiere.cg", created_at: new Date("2026-05-15").toISOString() }
    ],
    articles: defaultArticles,
  };
  localStorage.setItem("kte_mock_db", JSON.stringify(initialDb));
  return initialDb;
};

const saveLocalStorageDB = (db: MockDB) => {
  if (isBrowser) {
    localStorage.setItem("kte_mock_db", JSON.stringify(db));
  } else {
    // Keep in global memory if server-side
    (global as any).kteMockDb = db;
  }
};

// Global in-memory DB for Node.js backend environments (API routes)
if (typeof global !== "undefined" && !(global as any).kteMockDb) {
  (global as any).kteMockDb = {
    inscriptions_gala: [
      {
        id: "gala-1",
        nom: "Grace Mavoungou",
        email: "grace.mav@gmail.com",
        telephone: "+242 06 912 3456",
        type_pass: "vip",
        lycee: "Lycée Victor Augagneur",
        statut: "Approuvé",
        created_at: new Date("2026-05-20").toISOString(),
      },
      {
        id: "gala-2",
        nom: "Davy Makosso",
        email: "dmakosso@outlook.com",
        telephone: "+242 05 567 8901",
        type_pass: "bachelier",
        lycee: "Lycée Chaminade",
        statut: "En attente",
        created_at: new Date("2026-05-24").toISOString(),
      }
    ],
    inscriptions_jpo: [
      {
        id: "jpo-1",
        nom: "Sarah Taty",
        email: "sarahtaty@gmail.com",
        telephone: "+242 05 444 5566",
        pole: "tech",
        session: "Matin (09h - 12h)",
        lycee: "Lycée de la Révolution",
        classe: "Terminale D",
        source: "Facebook",
        statut: "Approuvé",
        created_at: new Date("2026-05-22").toISOString(),
      },
      {
        id: "jpo-2",
        nom: "Marc Loussou",
        email: "marclouss@gmail.com",
        telephone: "+242 06 777 8888",
        pole: "sante",
        session: "Après-midi (14h - 17h)",
        lycee: "Lycée Technique",
        classe: "Terminale C",
        source: "Bouche à oreille",
        statut: "En attente",
        created_at: new Date("2026-05-23").toISOString(),
      }
    ],
    demandes_caravane: [
      {
        id: "car-1",
        lycee: "Lycée Victor Augagneur",
        arrondissement: "Arrond. 3",
        responsable: "M. Jean-Paul Balossa (Proviseur)",
        telephone: "+242 05 555 4433",
        email: "jp.balossa@gmail.com",
        nb_eleves: 850,
        message: "Nous souhaiterions vivement accueillir la Caravane KTE pour orienter nos élèves de Terminale avant les épreuves du Baccalauréat.",
        statut: "Approuvé",
        created_at: new Date("2026-05-18").toISOString(),
      }
    ],
    newsletter: [
      { id: "news-1", email: "contact@lumiere.cg", created_at: new Date("2026-05-15").toISOString() }
    ],
    articles: defaultArticles,
  };
}

export const mockDb = {
  get: (table: keyof MockDB) => {
    if (isBrowser) {
      return getLocalStorageDB()[table];
    }
    return ((global as any).kteMockDb || {})[table] || [];
  },
  insert: (table: keyof MockDB, data: any) => {
    const newItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      created_at: new Date().toISOString(),
    };
    if (isBrowser) {
      const db = getLocalStorageDB();
      db[table].push(newItem);
      saveLocalStorageDB(db);
    } else {
      const db = (global as any).kteMockDb;
      db[table].push(newItem);
    }
    return newItem;
  },
  updateStatus: (table: keyof MockDB, id: string, statut: string) => {
    if (isBrowser) {
      const db = getLocalStorageDB();
      db[table] = db[table].map((item) =>
        item.id === id ? { ...item, statut } : item
      );
      saveLocalStorageDB(db);
    } else {
      const db = (global as any).kteMockDb;
      db[table] = db[table].map((item: any) =>
        item.id === id ? { ...item, statut } : item
      );
    }
  },
  delete: (table: keyof MockDB, id: string) => {
    if (isBrowser) {
      const db = getLocalStorageDB();
      db[table] = db[table].filter((item) => item.id !== id);
      saveLocalStorageDB(db);
    } else {
      const db = (global as any).kteMockDb;
      db[table] = db[table].filter((item: any) => item.id !== id);
    }
  }
};
