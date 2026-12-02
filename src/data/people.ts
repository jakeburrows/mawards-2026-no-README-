export type Person = {
  id: string;
  name: string;
  title: string;
  department: string;
  /** Eligible for Rookie of the Year (calendar year 2026 joiners) */
  isRookie: boolean;
  /** Prior award labels shown as alumni notes */
  alumniNotes?: string[];
};

/**
 * Tokyo office nominee roster (unique people).
 * Managers appear under Management only.
 * Rookie flags = 2026 joiners confirmed via #tokyo_office.
 */
export const PEOPLE: Person[] = [
  // Management
  {
    id: "masayuki-akada",
    name: "Masayuki (Marty) Akada",
    title: "Country Manager, Japan",
    department: "Management",
    isRookie: false,
  },
  {
    id: "jake-burrows",
    name: "Jake Burrows",
    title: "Sales Director",
    department: "Management",
    isRookie: false,
  },
  {
    id: "joseph-latteri",
    name: "Joseph Latteri",
    title: "CS Regional Director",
    department: "Management",
    isRookie: false,
  },
  {
    id: "shun-okai",
    name: "Shun Okai",
    title: "Sr CS Director",
    department: "Management",
    isRookie: false,
  },
  {
    id: "keiko-okada",
    name: "Keiko Okada",
    title: "Sr Manager, Field Marketing",
    department: "Management",
    isRookie: false,
    alumniNotes: ["Fashionista (past)"],
  },
  {
    id: "lucy-li",
    name: "Lucy Li",
    title: "People Business Partner, North Asia",
    department: "Management",
    isRookie: false,
  },

  // Enterprise Growth AE
  {
    id: "masanori-uehara",
    name: "Masanori Uehara",
    title: "Sr Enterprise Account Manager II",
    department: "Enterprise Growth AE",
    isRookie: false,
  },
  {
    id: "momo-miyazaki",
    name: "Momo Miyazaki",
    title: "Sr Enterprise Account Manager",
    department: "Enterprise Growth AE",
    isRookie: false,
  },
  {
    id: "hiroyoshi-nakagawa",
    name: "Hiroyoshi Nakagawa",
    title: "Enterprise Account Manager",
    department: "Enterprise Growth AE",
    isRookie: false,
  },
  {
    id: "reona-tanaka",
    name: "Reona Tanaka",
    title: "Enterprise Account Manager",
    department: "Enterprise Growth AE",
    isRookie: false,
  },
  {
    id: "jieun-oh",
    name: "Jieun Oh",
    title: "Jr Enterprise Account Manager",
    department: "Enterprise Growth AE",
    isRookie: false,
  },
  {
    id: "hideki-takayama",
    name: "Hideki Takayama",
    title: "Enterprise Account Manager",
    department: "Enterprise Growth AE",
    isRookie: true,
  },

  // NNL AE
  {
    id: "iyo-yamasaki",
    name: "Iyo Yamasaki",
    title: "Sr Enterprise New Logo Representative",
    department: "NNL AE",
    isRookie: false,
  },
  {
    id: "ryo-takahashi",
    name: "Ryo Takahashi",
    title: "Sr Enterprise New Logo Representative",
    department: "NNL AE",
    isRookie: false,
  },

  // ECS
  {
    id: "ryozo-tanaka",
    name: "Ryozo Tanaka",
    title: "Enterprise Corporate Sales",
    department: "ECS",
    isRookie: false,
    alumniNotes: ["Emerging Leader"],
  },
  {
    id: "satoru-kamibayashi",
    name: "Satoru Kamibayashi",
    title: "Enterprise Corporate Sales II",
    department: "ECS",
    isRookie: false,
  },

  // CSE Platinum
  {
    id: "yuki-hirajo",
    name: "Yuki Hirajo",
    title: "Sr Enterprise Client Success Executive",
    department: "CSE Platinum",
    isRookie: false,
  },
  {
    id: "nanami-hase",
    name: "Nanami Hase",
    title: "Sr Enterprise Client Success Executive",
    department: "CSE Platinum",
    isRookie: false,
  },
  {
    id: "shoko-enomoto",
    name: "Shoko Enomoto",
    title: "Enterprise Client Success Executive II",
    department: "CSE Platinum",
    isRookie: false,
    alumniNotes: ["Client Success Award"],
  },
  {
    id: "enika-liu",
    name: "Enika Liu",
    title: "Enterprise Client Success Executive II",
    department: "CSE Platinum",
    isRookie: true,
  },
  {
    id: "miki-hamakawa",
    name: "Miki Hamakawa",
    title: "Enterprise Client Success Executive",
    department: "CSE Platinum",
    isRookie: false,
  },

  // CSE Scaled
  {
    id: "kozue-irei",
    name: "Kozue Irei",
    title: "Enterprise Client Success Executive",
    department: "CSE Scaled",
    isRookie: false,
  },
  {
    id: "shizuku-takayama",
    name: "Shizuku Takayama",
    title: "Enterprise Client Success Executive",
    department: "CSE Scaled",
    isRookie: false,
    alumniNotes: ["Rookie of the Year"],
  },
  {
    id: "chihiro-saito",
    name: "Chihiro Saito",
    title: "Enterprise Client Success Executive",
    department: "CSE Scaled",
    isRookie: false,
    alumniNotes: ["Culture Captain"],
  },
  {
    id: "mao-matsumoto",
    name: "Mao Matsumoto",
    title: "Enterprise Client Success Executive",
    department: "CSE Scaled",
    isRookie: false,
  },

  // BDR
  {
    id: "miu-kawarasaki",
    name: "Miu Kawarasaki",
    title: "Sr Business Development Representative I",
    department: "BDR",
    isRookie: false,
    alumniNotes: ["Super Hero Sidekick"],
  },
  {
    id: "takumine-matsuo",
    name: "Takumine Matsuo",
    title: "Business Development Representative I",
    department: "BDR",
    isRookie: false,
  },
  {
    id: "shuhei-goto",
    name: "Shuhei Goto",
    title: "Business Development Representative I",
    department: "BDR",
    isRookie: true,
  },

  // Renewals
  {
    id: "suzu-murasato",
    name: "Suzu Murasato",
    title: "Renewal Manager II",
    department: "Renewals",
    isRookie: false,
  },

  // Managed Service
  {
    id: "anzu-kobayashi",
    name: "Anzu Kobayashi",
    title: "Managed Services Associate",
    department: "Managed Service",
    isRookie: true,
  },

  // CSS
  {
    id: "noriko-ohkita",
    name: "Noriko Ohkita",
    title: "Sr Client Services Analyst - Level 3",
    department: "CSS",
    isRookie: false,
  },
  {
    id: "soya-kanemaru",
    name: "Soya Kanemaru",
    title: "Sr Client Services Analyst - Level 3",
    department: "CSS",
    isRookie: false,
  },
  {
    id: "tamaki-yoshikiyo",
    name: "Tamaki Yoshikiyo",
    title: "Premium Support Programs Manager",
    department: "CSS",
    isRookie: false,
  },
  {
    id: "sakiko-murakami",
    name: "Sakiko Murakami",
    title: "Client Success Specialist",
    department: "CSS",
    isRookie: false,
  },
  {
    id: "shion-kuriyama",
    name: "Shion Kuriyama",
    title: "Client Success Specialist",
    department: "CSS",
    isRookie: true,
  },
  {
    id: "sakurako-iwamoto",
    name: "Sakurako Iwamoto",
    title: "Client Success Specialist",
    department: "CSS",
    isRookie: true,
  },
  {
    id: "valentina-hanada",
    name: "Valentina Hanada",
    title: "Client Success Specialist",
    department: "CSS",
    isRookie: true,
  },
  {
    id: "sihoon-kim",
    name: "Si Hoon Kim",
    title: "Client Success Specialist",
    department: "CSS",
    isRookie: true,
  },

  // Solutions
  {
    id: "kumpei-otsuka",
    name: "Kumpei Otsuka",
    title: "Solutions Consultant",
    department: "Solutions",
    isRookie: false,
  },

  // Implementation
  {
    id: "hana-yoshida",
    name: "Hana Yoshida",
    title: "Implementation Manager",
    department: "Implementation",
    isRookie: false,
  },
  {
    id: "aimi-hatayama",
    name: "Aimi Hatayama",
    title: "Implementation Manager",
    department: "Implementation",
    isRookie: true,
  },
  {
    id: "marco-cheng",
    name: "Marco Cheng",
    title: "Implementation Manager",
    department: "Implementation",
    isRookie: true,
  },

  // Admin
  {
    id: "airi-smith",
    name: "Airi Smith",
    title: "Administrative Assistant",
    department: "Admin",
    isRookie: true,
  },

  // SMB Client Success
  {
    id: "shiori-masumitsu",
    name: "Shiori Masumitsu",
    title: "Sr Customer Success Manager",
    department: "SMB Client Success",
    isRookie: false,
  },
  {
    id: "lisa-igarashi",
    name: "Lisa Igarashi Vanderhoof",
    title: "Customer Success Manager",
    department: "SMB Client Success",
    isRookie: false,
  },
  {
    id: "haruka-matsuzaki",
    name: "Haruka Matsuzaki",
    title: "Customer Success Manager",
    department: "SMB Client Success",
    isRookie: false,
  },
  {
    id: "tomoya-maekawa",
    name: "Tomoya Maekawa",
    title: "Account Manager II",
    department: "SMB Client Success",
    isRookie: true,
  },

  // SMB Renewals
  {
    id: "ibuki-shima",
    name: "Ibuki Shima",
    title: "Renewal Manager II",
    department: "SMB Renewals",
    isRookie: false,
  },

  // Product Support
  {
    id: "yuki-yamaguchi",
    name: "Yuki Yamaguchi",
    title: "Product Support Expert",
    department: "Product Support",
    isRookie: true,
  },

  // Client Acquisition
  {
    id: "yuji-sasaki",
    name: "Yuji Sasaki",
    title: "Sales Consultant",
    department: "Client Acquisition",
    isRookie: false,
  },
  {
    id: "ayumi-mantoku",
    name: "Ayumi Mantoku",
    title: "SMB Account Executive",
    department: "Client Acquisition",
    isRookie: false,
  },
  {
    id: "gabriel-galvano",
    name: "Gabriel Pradipta David Galvano",
    title: "Sales Consultant",
    department: "Client Acquisition",
    isRookie: false,
  },
  {
    id: "younkyung-jeon",
    name: "Younkyung Jeon",
    title: "Sales Consultant",
    department: "Client Acquisition",
    isRookie: false,
  },
  {
    id: "norihide-kaseda",
    name: "Norihide Kaseda",
    title: "Sales Consultant",
    department: "Client Acquisition",
    isRookie: true,
  },

  // Client Insights
  {
    id: "aya-matsumoto",
    name: "Aya Matsumoto",
    title: "Media Analyst",
    department: "Client Insights",
    isRookie: false,
  },
  {
    id: "keiko-yamasaki",
    name: "Keiko Yamasaki",
    title: "Media Analyst (Maternity Leave)",
    department: "Client Insights",
    isRookie: false,
  },
  {
    id: "thuy-hoang",
    name: "Thuy Hoang",
    title: "Sr Client Project Management Specialist",
    department: "Client Insights",
    isRookie: false,
    alumniNotes: ["Work Hard Play Hard"],
  },
  {
    id: "mone-sano",
    name: "Mone Sano",
    title: "Insights Analyst",
    department: "Client Insights",
    isRookie: false,
  },

  // Central / shared
  {
    id: "tomoka-aiyama",
    name: "Tomoka Aiyama",
    title: "Deal Desk Analyst",
    department: "Deal Desk",
    isRookie: false,
  },
  {
    id: "akari-matsumoto",
    name: "Akari Matsumoto",
    title: "Field Marketing Manager",
    department: "Marketing",
    isRookie: false,
  },
  {
    id: "agne-lew",
    name: "Agne Lew",
    title: "Talent Acquisition Partner",
    department: "Talent Acquisition",
    isRookie: false,
  },
  {
    id: "makiko-tanaka",
    name: "Makiko Tanaka",
    title: "Collections Analyst",
    department: "Collections",
    isRookie: false,
  },
  {
    id: "cristine-chan",
    name: "Cristine Chan",
    title: "Collections Analyst",
    department: "Collections",
    isRookie: true,
  },
];

export const DEPARTMENT_ORDER = [
  "Management",
  "Enterprise Growth AE",
  "NNL AE",
  "ECS",
  "CSE Platinum",
  "CSE Scaled",
  "BDR",
  "Renewals",
  "Managed Service",
  "CSS",
  "Solutions",
  "Implementation",
  "Admin",
  "SMB Client Success",
  "SMB Renewals",
  "Product Support",
  "Client Acquisition",
  "Client Insights",
  "Deal Desk",
  "Marketing",
  "Talent Acquisition",
  "Collections",
] as const;

export function peopleForCategory(rookiesOnly?: boolean): Person[] {
  const list = rookiesOnly ? PEOPLE.filter((p) => p.isRookie) : PEOPLE;
  return [...list].sort((a, b) => {
    const da = DEPARTMENT_ORDER.indexOf(
      a.department as (typeof DEPARTMENT_ORDER)[number],
    );
    const db = DEPARTMENT_ORDER.indexOf(
      b.department as (typeof DEPARTMENT_ORDER)[number],
    );
    if (da !== db) return da - db;
    return a.name.localeCompare(b.name);
  });
}

export function personById(id: string): Person | undefined {
  return PEOPLE.find((p) => p.id === id);
}
