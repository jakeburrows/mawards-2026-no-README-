export type AlumniAward = {
  /** Only show trophy when voting in this category */
  categoryId: string;
  labelEn: string;
  labelJp: string;
};

export type Person = {
  id: string;
  name: string;
  title: string;
  department: string;
  /** Eligible for Rookie of the Year (calendar year 2026 joiners) */
  isRookie: boolean;
  /** Used for Fashionista (men/women) nominee lists */
  gender: "m" | "f";
  /** Past wins — trophy only appears in the matching category dropdown */
  alumniAwards?: AlumniAward[];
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
    gender: "m",
  },
  {
    id: "jake-burrows",
    name: "Jake Burrows",
    title: "Sales Director",
    department: "Management",
    isRookie: false,
    gender: "m",
  },
  {
    id: "joseph-latteri",
    name: "Joseph Latteri",
    title: "CS Regional Director",
    department: "Management",
    isRookie: false,
    gender: "m",
  },
  {
    id: "shun-okai",
    name: "Shun Okai",
    title: "Sr CS Director",
    department: "Management",
    isRookie: false,
    gender: "m",
  },
  {
    id: "keiko-okada",
    name: "Keiko Okada",
    title: "Sr Manager, Field Marketing",
    department: "Central Functions",
    isRookie: false,
    gender: "f",
    alumniAwards: [
      {
        categoryId: "fashionista",
        labelEn: "Fashionista Hall of Fame",
        labelJp: "ファッショニスタ殿堂入り",
      },
    ],
  },
  {
    id: "hay-yau",
    name: "Hay Yau",
    title: "Revenue Operations Director",
    department: "Management",
    isRookie: false,
    gender: "m",
  },
  {
    id: "lucy-li",
    name: "Lucy Li",
    title: "People Business Partner, North Asia",
    department: "Central Functions",
    isRookie: false,
    gender: "f",
  },

  // Enterprise Sales (Growth + NNL)
  {
    id: "masanori-uehara",
    name: "Masanori Uehara",
    title: "Sr Enterprise Account Manager II",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "m",
  },
  {
    id: "momo-miyazaki",
    name: "Momo Miyazaki",
    title: "Sr Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "f",
  },
  {
    id: "hiroyoshi-nakagawa",
    name: "Hiroyoshi Nakagawa",
    title: "Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "m",
  },
  {
    id: "reona-tanaka",
    name: "Reona Tanaka",
    title: "Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "f",
  },
  {
    id: "jieun-oh",
    name: "Jieun Oh",
    title: "Jr Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "f",
  },
  {
    id: "hideki-takayama",
    name: "Hideki Takayama",
    title: "Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: true,
    gender: "m",
  },
  {
    id: "iyo-yamasaki",
    name: "Iyo Yamasaki",
    title: "Sr Enterprise New Logo Representative",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "f",
  },
  {
    id: "ryo-takahashi",
    name: "Ryo Takahashi",
    title: "Sr Enterprise New Logo Representative",
    department: "Enterprise Sales",
    isRookie: false,
    gender: "m",
  },

  // CA (MM/SMB Sales)
  {
    id: "yuji-sasaki",
    name: "Yuji Sasaki",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
    gender: "m",
  },
  {
    id: "ayumi-mantoku",
    name: "Ayumi Mantoku",
    title: "SMB Account Executive",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
    gender: "f",
  },
  {
    id: "gabriel-galvano",
    name: "Gabriel Pradipta David Galvano",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
    gender: "m",
  },
  {
    id: "younkyung-jeon",
    name: "Younkyung Jeon",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
    gender: "f",
  },
  {
    id: "norihide-kaseda",
    name: "Norihide Kaseda",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: true,
    gender: "m",
  },
  {
    id: "reiha-ishijima",
    name: "Reiha Ishijima",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: true,
    gender: "f",
  },

  // ES CS (CSE Platinum + CSE Scaled + CSS)
  {
    id: "yuki-hirajo",
    name: "Yuki Hirajo",
    title: "Sr Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "nanami-hase",
    name: "Nanami Hase",
    title: "Sr Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "shoko-enomoto",
    name: "Shoko Enomoto",
    title: "Enterprise Client Success Executive II",
    department: "ES CS",
    isRookie: false,
    gender: "f",
    alumniAwards: [{ categoryId: "client-excellence", labelEn: "Client Success Award", labelJp: "クライアントサクセス賞" }],
  },
  {
    id: "enika-liu",
    name: "Enika Liu",
    title: "Enterprise Client Success Executive II",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },
  {
    id: "miki-hamakawa",
    name: "Miki Hamakawa",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "kozue-irei",
    name: "Kozue Irei",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "shizuku-takayama",
    name: "Shizuku Takayama",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
    alumniAwards: [{ categoryId: "rookie", labelEn: "Rookie of the Year", labelJp: "ルーキー・オブ・ザ・イヤー" }],
  },
  {
    id: "chihiro-saito",
    name: "Chihiro Saito",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
    alumniAwards: [{ categoryId: "culture-captain", labelEn: "Culture Captain", labelJp: "カルチャーキャプテン" }],
  },
  {
    id: "mao-matsumoto",
    name: "Mao Matsumoto",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "noriko-ohkita",
    name: "Noriko Ohkita",
    title: "Sr Client Services Analyst - Level 3",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "soya-kanemaru",
    name: "Soya Kanemaru",
    title: "Sr Client Services Analyst - Level 3",
    department: "ES CS",
    isRookie: false,
    gender: "m",
  },
  {
    id: "tamaki-yoshikiyo",
    name: "Tamaki Yoshikiyo",
    title: "Premium Support Programs Manager",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "sakiko-murakami",
    name: "Sakiko Murakami",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "shion-kuriyama",
    name: "Shion Kuriyama",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },
  {
    id: "sakurako-iwamoto",
    name: "Sakurako Iwamoto",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },
  {
    id: "valentina-hanada",
    name: "Valentina Hanada",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },
  {
    id: "sihoon-kim",
    name: "Si Hoon Kim",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
    gender: "m",
  },
  {
    id: "serena-goto",
    name: "Serena Goto",
    title: "Members Contractor - Customer Success",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },
  {
    id: "karen-kinoshita",
    name: "Karen Kinoshita",
    title: "Members Contractor - Customer Success",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },
  {
    id: "miharu-imaeda",
    name: "Miharu Imaeda",
    title: "Members Contractor - Customer Success",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },

  // ECS
  {
    id: "ryozo-tanaka",
    name: "Ryozo Tanaka",
    title: "Enterprise Corporate Sales",
    department: "ECS",
    isRookie: false,
    gender: "m",
    alumniAwards: [{ categoryId: "emerging-leader", labelEn: "Emerging Leader", labelJp: "エマージングリーダー" }],
  },
  {
    id: "satoru-kamibayashi",
    name: "Satoru Kamibayashi",
    title: "Enterprise Corporate Sales II",
    department: "ECS",
    isRookie: false,
    gender: "m",
  },

  // BDR
  {
    id: "miu-kawarasaki",
    name: "Miu Kawarasaki",
    title: "Sr Business Development Representative",
    department: "BDR",
    isRookie: false,
    gender: "f",
    alumniAwards: [{ categoryId: "sidekick", labelEn: "Best Sidekick", labelJp: "ベスト相棒" }],
  },
  {
    id: "takumine-matsuo",
    name: "Takumine Matsuo",
    title: "Business Development Representative I",
    department: "BDR",
    isRookie: false,
    gender: "m",
  },
  {
    id: "shuhei-goto",
    name: "Shuhei Goto",
    title: "Business Development Representative I",
    department: "BDR",
    isRookie: true,
    gender: "m",
  },

  // Renewals (Enterprise + SMB)
  {
    id: "suzu-murasato",
    name: "Suzu Murasato",
    title: "Renewal Manager II",
    department: "Renewals",
    isRookie: false,
    gender: "f",
  },
  {
    id: "ibuki-shima",
    name: "Ibuki Shima",
    title: "Renewal Manager II",
    department: "Renewals",
    isRookie: false,
    gender: "f",
  },

  // Central Functions (Managed Service)
  {
    id: "anzu-kobayashi",
    name: "Anzu Kobayashi",
    title: "Managed Services Associate",
    department: "Central Functions",
    isRookie: true,
    gender: "f",
  },

  // ES CS (Solutions)
  {
    id: "kumpei-otsuka",
    name: "Kumpei Otsuka",
    title: "Solutions Consultant",
    department: "ES CS",
    isRookie: false,
    gender: "m",
  },

  // Implementation
  {
    id: "hana-yoshida",
    name: "Hana Yoshida",
    title: "Implementation Manager",
    department: "Implementation",
    isRookie: false,
    gender: "f",
  },
  {
    id: "aimi-hatayama",
    name: "Aimi Hatayama",
    title: "Implementation Manager",
    department: "Implementation",
    isRookie: true,
    gender: "f",
  },
  {
    id: "marco-cheng",
    name: "Marco Cheng",
    title: "Implementation Manager",
    department: "Implementation",
    isRookie: true,
    gender: "m",
  },

  // Central Functions (Admin)
  {
    id: "airi-smith",
    name: "Airi Smith",
    title: "Administrative Assistant",
    department: "Central Functions",
    isRookie: true,
    gender: "f",
  },

  // SMB CS
  {
    id: "shiori-masumitsu",
    name: "Shiori Masumitsu",
    title: "Sr Customer Success Manager",
    department: "SMB CS",
    isRookie: false,
    gender: "f",
    alumniAwards: [
      {
        categoryId: "client-excellence",
        labelEn: "Client Excellence Award",
        labelJp: "クライアントエクセレンス賞",
      },
    ],
  },
  {
    id: "lisa-igarashi",
    name: "Lisa Igarashi Vanderhoof",
    title: "Customer Success Manager",
    department: "SMB CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "haruka-matsuzaki",
    name: "Haruka Matsuzaki",
    title: "Customer Success Manager",
    department: "SMB CS",
    isRookie: false,
    gender: "f",
  },
  {
    id: "tomoya-maekawa",
    name: "Tomoya Maekawa",
    title: "Account Manager II",
    department: "SMB CS",
    isRookie: true,
    gender: "m",
  },

  // ES CS (Product Support)
  {
    id: "yuki-yamaguchi",
    name: "Yuki Yamaguchi",
    title: "Product Support Expert",
    department: "ES CS",
    isRookie: true,
    gender: "f",
  },

  // Client Insights
  {
    id: "aya-matsumoto",
    name: "Aya Matsumoto",
    title: "Media Analyst",
    department: "Client Insights",
    isRookie: false,
    gender: "f",
  },
  {
    id: "keiko-yamasaki",
    name: "Keiko Yamasaki",
    title: "Media Analyst (Maternity Leave)",
    department: "Client Insights",
    isRookie: false,
    gender: "f",
  },
  {
    id: "thuy-hoang",
    name: "Thuy Hoang",
    title: "Sr Client Project Management Specialist",
    department: "Client Insights",
    isRookie: false,
    gender: "f",
    alumniAwards: [{ categoryId: "whph", labelEn: "Work Hard Play Hard", labelJp: "ワークハード・プレイハード" }],
  },
  {
    id: "mone-sano",
    name: "Mone Sano",
    title: "Insights Analyst",
    department: "Client Insights",
    isRookie: false,
    gender: "f",
  },

  // Central Functions / Talent / Sales Ops (Collections)
  {
    id: "alan-chen",
    name: "Alan Chen",
    title: "Director, Deal Desk",
    department: "Central Functions",
    isRookie: false,
    gender: "m",
  },
  {
    id: "tomoka-aiyama",
    name: "Tomoka Aiyama",
    title: "Deal Desk Analyst",
    department: "Central Functions",
    isRookie: false,
    gender: "f",
  },
  {
    id: "akari-matsumoto",
    name: "Akari Matsumoto",
    title: "Field Marketing Manager",
    department: "Central Functions",
    isRookie: false,
    gender: "f",
  },
  {
    id: "agne-lew",
    name: "Agne Lew",
    title: "Talent Acquisition Partner",
    department: "Talent Acquisition",
    isRookie: false,
    gender: "f",
  },
  {
    id: "makiko-tanaka",
    name: "Makiko Tanaka",
    title: "Collections Analyst",
    department: "Central Functions",
    isRookie: false,
    gender: "f",
  },
  {
    id: "cristine-chan",
    name: "Cristine Chan",
    title: "Collections Analyst",
    department: "Central Functions",
    isRookie: true,
    gender: "f",
  },
];

/** Alphabetical (case-insensitive) department filter order */
export const DEPARTMENT_ORDER = [
  "BDR",
  "CA (MM/SMB Sales)",
  "Central Functions",
  "Client Insights",
  "ECS",
  "Enterprise Sales",
  "ES CS",
  "Implementation",
  "Management",
  "Renewals",
  "SMB CS",
  "Talent Acquisition",
] as const;

export type PeopleFilter = {
  rookiesOnly?: boolean;
  genderFilter?: "m" | "f";
  excludeIds?: string[];
};

export function peopleForCategory(filter?: boolean | PeopleFilter): Person[] {
  const opts: PeopleFilter =
    typeof filter === "boolean" ? { rookiesOnly: filter } : filter ?? {};
  let list = PEOPLE;
  if (opts.rookiesOnly) list = list.filter((p) => p.isRookie);
  if (opts.genderFilter) list = list.filter((p) => p.gender === opts.genderFilter);
  if (opts.excludeIds?.length) {
    const skip = new Set(opts.excludeIds);
    list = list.filter((p) => !skip.has(p.id));
  }
  // Alphabetical by name for nominee dropdowns
  return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

export function awardForCategory(
  person: Person,
  categoryId: string,
): AlumniAward | undefined {
  return person.alumniAwards?.find((a) => a.categoryId === categoryId);
}

export function personById(id: string): Person | undefined {
  return PEOPLE.find((p) => p.id === id);
}

/**
 * Stable voter codes — pinned so adding people later does not renumber
 * existing MW-## check-ins. New joiners get the next free MW number.
 */
const VOTER_CODES: Record<string, string> = {
  "agne-lew": "MW-01",
  "aimi-hatayama": "MW-02",
  "airi-smith": "MW-03",
  "akari-matsumoto": "MW-04",
  "anzu-kobayashi": "MW-05",
  "aya-matsumoto": "MW-06",
  "ayumi-mantoku": "MW-07",
  "chihiro-saito": "MW-08",
  "cristine-chan": "MW-09",
  "enika-liu": "MW-10",
  "gabriel-galvano": "MW-11",
  "hana-yoshida": "MW-12",
  "haruka-matsuzaki": "MW-13",
  "hay-yau": "MW-14",
  "hideki-takayama": "MW-15",
  "hiroyoshi-nakagawa": "MW-16",
  "ibuki-shima": "MW-17",
  "iyo-yamasaki": "MW-18",
  "jake-burrows": "MW-19",
  "jieun-oh": "MW-20",
  "joseph-latteri": "MW-21",
  "keiko-okada": "MW-22",
  "keiko-yamasaki": "MW-23",
  "kozue-irei": "MW-24",
  "kumpei-otsuka": "MW-25",
  "lisa-igarashi": "MW-26",
  "lucy-li": "MW-27",
  "makiko-tanaka": "MW-28",
  "mao-matsumoto": "MW-29",
  "marco-cheng": "MW-30",
  "masanori-uehara": "MW-31",
  "masayuki-akada": "MW-32",
  "miki-hamakawa": "MW-33",
  "miu-kawarasaki": "MW-34",
  "momo-miyazaki": "MW-35",
  "mone-sano": "MW-36",
  "nanami-hase": "MW-37",
  "norihide-kaseda": "MW-38",
  "noriko-ohkita": "MW-39",
  "reona-tanaka": "MW-40",
  "ryo-takahashi": "MW-41",
  "ryozo-tanaka": "MW-42",
  "sakiko-murakami": "MW-43",
  "sakurako-iwamoto": "MW-44",
  "satoru-kamibayashi": "MW-45",
  "shion-kuriyama": "MW-46",
  "shiori-masumitsu": "MW-47",
  "shizuku-takayama": "MW-48",
  "shoko-enomoto": "MW-49",
  "shuhei-goto": "MW-50",
  "shun-okai": "MW-51",
  "sihoon-kim": "MW-52",
  "soya-kanemaru": "MW-53",
  "suzu-murasato": "MW-54",
  "takumine-matsuo": "MW-55",
  "tamaki-yoshikiyo": "MW-56",
  "thuy-hoang": "MW-57",
  "tomoka-aiyama": "MW-58",
  "tomoya-maekawa": "MW-59",
  "valentina-hanada": "MW-60",
  "younkyung-jeon": "MW-61",
  "yuji-sasaki": "MW-62",
  "yuki-hirajo": "MW-63",
  "yuki-yamaguchi": "MW-64",
  "alan-chen": "MW-65",
  "reiha-ishijima": "MW-66",
  "serena-goto": "MW-67",
  "karen-kinoshita": "MW-68",
  "miharu-imaeda": "MW-69",
};

export function voterCodeFor(id: string): string {
  return VOTER_CODES[id] ?? id;
}

export function personByVoterCode(code: string): Person | undefined {
  const normalized = code.trim().toUpperCase();
  const id = Object.entries(VOTER_CODES).find(([, c]) => c === normalized)?.[0];
  return id ? personById(id) : undefined;
}

export function allVoterRoster(): { id: string; name: string; code: string; department: string }[] {
  return [...PEOPLE]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => ({
      id: p.id,
      name: p.name,
      code: voterCodeFor(p.id),
      department: p.department,
    }));
}

/** Departments with only one nominee — useful for reassignment. */
export function singletonDepartments(): { department: string; person: Person }[] {
  const counts = new Map<string, Person[]>();
  for (const p of PEOPLE) {
    const list = counts.get(p.department) ?? [];
    list.push(p);
    counts.set(p.department, list);
  }
  return [...counts.entries()]
    .filter(([, list]) => list.length === 1)
    .map(([department, list]) => ({ department, person: list[0]! }));
}
