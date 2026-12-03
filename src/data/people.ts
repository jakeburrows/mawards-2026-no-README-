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
    department: "Central Functions",
    isRookie: false,
  },
  {
    id: "hay-yau",
    name: "Hay Yau",
    title: "Revenue Operations Director",
    department: "Management",
    isRookie: false,
  },
  {
    id: "lucy-li",
    name: "Lucy Li",
    title: "People Business Partner, North Asia",
    department: "Central Functions",
    isRookie: false,
  },

  // Enterprise Sales (Growth + NNL)
  {
    id: "masanori-uehara",
    name: "Masanori Uehara",
    title: "Sr Enterprise Account Manager II",
    department: "Enterprise Sales",
    isRookie: false,
  },
  {
    id: "momo-miyazaki",
    name: "Momo Miyazaki",
    title: "Sr Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
  },
  {
    id: "hiroyoshi-nakagawa",
    name: "Hiroyoshi Nakagawa",
    title: "Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
  },
  {
    id: "reona-tanaka",
    name: "Reona Tanaka",
    title: "Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
  },
  {
    id: "jieun-oh",
    name: "Jieun Oh",
    title: "Jr Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: false,
  },
  {
    id: "hideki-takayama",
    name: "Hideki Takayama",
    title: "Enterprise Account Manager",
    department: "Enterprise Sales",
    isRookie: true,
  },
  {
    id: "iyo-yamasaki",
    name: "Iyo Yamasaki",
    title: "Sr Enterprise New Logo Representative",
    department: "Enterprise Sales",
    isRookie: false,
  },
  {
    id: "ryo-takahashi",
    name: "Ryo Takahashi",
    title: "Sr Enterprise New Logo Representative",
    department: "Enterprise Sales",
    isRookie: false,
  },

  // CA (MM/SMB Sales)
  {
    id: "yuji-sasaki",
    name: "Yuji Sasaki",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
  },
  {
    id: "ayumi-mantoku",
    name: "Ayumi Mantoku",
    title: "SMB Account Executive",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
  },
  {
    id: "gabriel-galvano",
    name: "Gabriel Pradipta David Galvano",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
  },
  {
    id: "younkyung-jeon",
    name: "Younkyung Jeon",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: false,
  },
  {
    id: "norihide-kaseda",
    name: "Norihide Kaseda",
    title: "Sales Consultant",
    department: "CA (MM/SMB Sales)",
    isRookie: true,
  },

  // ES CS (CSE Platinum + CSE Scaled + CSS)
  {
    id: "yuki-hirajo",
    name: "Yuki Hirajo",
    title: "Sr Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "nanami-hase",
    name: "Nanami Hase",
    title: "Sr Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "shoko-enomoto",
    name: "Shoko Enomoto",
    title: "Enterprise Client Success Executive II",
    department: "ES CS",
    isRookie: false,
    alumniAwards: [{ categoryId: "client-excellence", labelEn: "Client Success Award", labelJp: "クライアントサクセス賞" }],
  },
  {
    id: "enika-liu",
    name: "Enika Liu",
    title: "Enterprise Client Success Executive II",
    department: "ES CS",
    isRookie: true,
  },
  {
    id: "miki-hamakawa",
    name: "Miki Hamakawa",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "kozue-irei",
    name: "Kozue Irei",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "shizuku-takayama",
    name: "Shizuku Takayama",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    alumniAwards: [{ categoryId: "rookie", labelEn: "Rookie of the Year", labelJp: "ルーキー・オブ・ザ・イヤー" }],
  },
  {
    id: "chihiro-saito",
    name: "Chihiro Saito",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
    alumniAwards: [{ categoryId: "culture-captain", labelEn: "Culture Captain", labelJp: "カルチャーキャプテン" }],
  },
  {
    id: "mao-matsumoto",
    name: "Mao Matsumoto",
    title: "Enterprise Client Success Executive",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "noriko-ohkita",
    name: "Noriko Ohkita",
    title: "Sr Client Services Analyst - Level 3",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "soya-kanemaru",
    name: "Soya Kanemaru",
    title: "Sr Client Services Analyst - Level 3",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "tamaki-yoshikiyo",
    name: "Tamaki Yoshikiyo",
    title: "Premium Support Programs Manager",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "sakiko-murakami",
    name: "Sakiko Murakami",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: false,
  },
  {
    id: "shion-kuriyama",
    name: "Shion Kuriyama",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
  },
  {
    id: "sakurako-iwamoto",
    name: "Sakurako Iwamoto",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
  },
  {
    id: "valentina-hanada",
    name: "Valentina Hanada",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
  },
  {
    id: "sihoon-kim",
    name: "Si Hoon Kim",
    title: "Client Success Specialist",
    department: "ES CS",
    isRookie: true,
  },

  // ECS
  {
    id: "ryozo-tanaka",
    name: "Ryozo Tanaka",
    title: "Enterprise Corporate Sales",
    department: "ECS",
    isRookie: false,
    alumniAwards: [{ categoryId: "emerging-leader", labelEn: "Emerging Leader", labelJp: "エマージングリーダー" }],
  },
  {
    id: "satoru-kamibayashi",
    name: "Satoru Kamibayashi",
    title: "Enterprise Corporate Sales II",
    department: "ECS",
    isRookie: false,
  },

  // BDR
  {
    id: "miu-kawarasaki",
    name: "Miu Kawarasaki",
    title: "Sr Business Development Representative",
    department: "BDR",
    isRookie: false,
    alumniAwards: [{ categoryId: "sidekick", labelEn: "Super Hero Sidekick", labelJp: "ベスト相棒" }],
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

  // Renewals (Enterprise + SMB)
  {
    id: "suzu-murasato",
    name: "Suzu Murasato",
    title: "Renewal Manager II",
    department: "Renewals",
    isRookie: false,
  },
  {
    id: "ibuki-shima",
    name: "Ibuki Shima",
    title: "Renewal Manager II",
    department: "Renewals",
    isRookie: false,
  },

  // Central Functions (Managed Service)
  {
    id: "anzu-kobayashi",
    name: "Anzu Kobayashi",
    title: "Managed Services Associate",
    department: "Central Functions",
    isRookie: true,
  },

  // ES CS (Solutions)
  {
    id: "kumpei-otsuka",
    name: "Kumpei Otsuka",
    title: "Solutions Consultant",
    department: "ES CS",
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

  // Central Functions (Admin)
  {
    id: "airi-smith",
    name: "Airi Smith",
    title: "Administrative Assistant",
    department: "Central Functions",
    isRookie: true,
  },

  // SMB CS
  {
    id: "shiori-masumitsu",
    name: "Shiori Masumitsu",
    title: "Sr Customer Success Manager",
    department: "SMB CS",
    isRookie: false,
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
  },
  {
    id: "haruka-matsuzaki",
    name: "Haruka Matsuzaki",
    title: "Customer Success Manager",
    department: "SMB CS",
    isRookie: false,
  },
  {
    id: "tomoya-maekawa",
    name: "Tomoya Maekawa",
    title: "Account Manager II",
    department: "SMB CS",
    isRookie: true,
  },

  // ES CS (Product Support)
  {
    id: "yuki-yamaguchi",
    name: "Yuki Yamaguchi",
    title: "Product Support Expert",
    department: "ES CS",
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
    alumniAwards: [{ categoryId: "whph", labelEn: "Work Hard Play Hard", labelJp: "ワークハード・プレイハード" }],
  },
  {
    id: "mone-sano",
    name: "Mone Sano",
    title: "Insights Analyst",
    department: "Client Insights",
    isRookie: false,
  },

  // Central Functions / Talent / Sales Ops (Collections)
  {
    id: "tomoka-aiyama",
    name: "Tomoka Aiyama",
    title: "Deal Desk Analyst",
    department: "Central Functions",
    isRookie: false,
  },
  {
    id: "akari-matsumoto",
    name: "Akari Matsumoto",
    title: "Field Marketing Manager",
    department: "Central Functions",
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
    department: "Central Functions",
    isRookie: false,
  },
  {
    id: "cristine-chan",
    name: "Cristine Chan",
    title: "Collections Analyst",
    department: "Central Functions",
    isRookie: true,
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

export function peopleForCategory(rookiesOnly?: boolean): Person[] {
  const list = rookiesOnly ? PEOPLE.filter((p) => p.isRookie) : PEOPLE;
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

/** Stable anonymous-facing voter codes (MW-01…), alphabetical by name. */
const VOTER_CODES: Record<string, string> = Object.fromEntries(
  [...PEOPLE]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p, i) => [p.id, `MW-${String(i + 1).padStart(2, "0")}`]),
);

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
