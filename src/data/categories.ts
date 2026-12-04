const BASE = import.meta.env.BASE_URL;

export type Category = {
  id: string;
  order: number;
  en: string;
  jp: string;
  descriptionEn: string;
  descriptionJp: string;
  /** AI-generated badge for this question */
  image: string;
  /** First year this award appears */
  isNew?: boolean;
  /** If true, nominee dropdown is limited to 2026 rookies */
  rookiesOnly?: boolean;
  /** Limit nominees by gender (Fashionista) */
  genderFilter?: "m" | "f";
  /** People ineligible for this category (e.g. hall of fame) */
  excludeIds?: string[];
  /** Shown under the description when someone is hall-of-fame excluded */
  hallOfFameNoteEn?: string;
  hallOfFameNoteJp?: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "rookie",
    order: 1,
    en: "Rookie of the Year",
    jp: "ルーキー・オブ・ザ・イヤー",
    descriptionEn:
      "Who joined Meltwater Tokyo in 2026 and already made a real impact — ramping fast and contributing as part of the team?",
    descriptionJp:
      "2026年に入社し、すでに大きなインパクトを出している人。いち早くキャッチアップし、チームの一員として活躍しているルーキーは誰？",
    image: `${BASE}photos/categories/rookie.jpg`,
    rookiesOnly: true,
  },
  {
    id: "most-improved",
    order: 2,
    en: "Most Improved",
    jp: "成長賞",
    descriptionEn:
      "Who grew the most this year — in skills, confidence, ownership, or impact? Not just “good,” but clearly leveled up compared to where they started.",
    descriptionJp:
      "この1年でいちばん成長した人。スキル・自信・オーナーシップ・成果など、以前と比べて明らかに一段上がったと感じる人は誰？",
    image: `${BASE}photos/categories/most-improved.jpg`,
    isNew: true,
  },
  {
    id: "client-excellence",
    order: 3,
    en: "Client Excellence Award",
    jp: "クライアントエクセレンス賞",
    descriptionEn:
      "Who delivered outstanding client work this year — trust, care, results, and making clients feel genuinely looked after?",
    descriptionJp:
      "お客様対応・成果がすばらしい人。信頼関係・丁寧な対応・成果を通じて、お客様に「大切にされている」と感じてもらえた人は誰？",
    image: `${BASE}photos/categories/client-excellence.jpg`,
  },
  {
    id: "emerging-leader",
    order: 4,
    en: "Emerging Leader",
    jp: "エマージングリーダー賞",
    descriptionEn:
      "Who showed leadership this year — guiding others, setting direction, raising the bar — whether or not “manager” is in their title?",
    descriptionJp:
      "肩書きに関係なく、周りを導き、方向性を示し、チームの基準を引き上げた人は誰？",
    image: `${BASE}photos/categories/emerging-leader.jpg`,
  },
  {
    id: "sidekick",
    order: 5,
    en: "Best Sidekick",
    jp: "ベスト相棒賞",
    descriptionEn:
      "Who was the ultimate supporting partner — the person who made someone else’s win possible through backup, coordination, and reliability?",
    descriptionJp:
      "ヒーローを支える最高の相棒。バックアップ、調整、確実なサポートで、誰かの成功を可能にした人は誰？",
    image: `${BASE}photos/categories/sidekick.jpg`,
  },
  {
    id: "culture-captain",
    order: 6,
    en: "Culture Captain",
    jp: "カルチャーキャプテン賞",
    descriptionEn:
      "Who helped lead Tokyo office culture this year — events, energy, inclusion, and making this place feel like us?",
    descriptionJp:
      "東京オフィスのカルチャーを牽引した人。イベント、雰囲気、インクルージョンなど、「私たちらしさ」をつくった人は誰？",
    image: `${BASE}photos/categories/culture-captain.jpg`,
  },
  {
    id: "whph",
    order: 7,
    en: "Work Hard Play Hard",
    jp: "ワークハード・プレイハード賞",
    descriptionEn:
      "Who brought full energy to both the grind and the fun — closing strong and still showing up for the team outside pure work mode?",
    descriptionJp:
      "仕事も遊びも全力。しっかり成果を出しつつ、オフの場やチームの楽しさにも全力だった人は誰？",
    image: `${BASE}photos/categories/whph.jpg`,
  },
  {
    id: "ai-innovator",
    order: 8,
    en: "AI Innovator",
    jp: "AIイノベーター賞",
    descriptionEn:
      "Who pushed the office forward with AI this year — smart workflows, creative experiments, or helping others adopt tools that actually save time?",
    descriptionJp:
      "AIでオフィスを前に進めた人。賢いワークフロー、クリエイティブな実験、みんなが使える時短ツールの導入など、AI活用をリードした人は誰？",
    image: `${BASE}photos/categories/ai-innovator.jpg`,
    isNew: true,
  },
  {
    id: "fashionista-women",
    order: 9,
    en: "Fashionista (Women)",
    jp: "ファッショニスタ賞（女性）",
    descriptionEn:
      "Who brought the strongest style game this year — office looks that always turn heads?",
    descriptionJp:
      "今年いちばんファッションセンスが光った人。オフィスコーデでいつも目を引くスタイルの持ち主は誰？",
    image: `${BASE}photos/categories/fashionista-women.jpg`,
    isNew: true,
    genderFilter: "f",
    excludeIds: ["keiko-okada"],
    hallOfFameNoteEn:
      "Keiko Okada — Fashionista Hall of Fame (not eligible this year).",
    hallOfFameNoteJp:
      "Keiko Okada さんはファッショニスタ殿堂入りのため、今年は候補から除きます。",
  },
  {
    id: "fashionista-men",
    order: 10,
    en: "Fashionista (Men)",
    jp: "ファッショニスタ賞（男性）",
    descriptionEn:
      "Who brought the strongest style game this year — office looks that always turn heads?",
    descriptionJp:
      "今年いちばんファッションセンスが光った人。オフィスコーデでいつも目を引くスタイルの持ち主は誰？",
    image: `${BASE}photos/categories/fashionista-men.jpg`,
    isNew: true,
    genderFilter: "m",
  },
  {
    id: "office-contribution",
    order: 11,
    en: "Biggest Office Contribution",
    jp: "オフィス貢献賞",
    descriptionEn:
      "Who contributed the most to the Tokyo office as a whole — beyond their day job — making the workplace better for everyone?",
    descriptionJp:
      "本業以外も含め、東京オフィス全体への貢献がいちばん大きかった人。みんなが働きやすい環境づくりに力を発揮した人は誰？",
    image: `${BASE}photos/categories/office-contribution.jpg`,
    isNew: true,
  },
  {
    id: "unsung-hero",
    order: 12,
    en: "Unsung Hero",
    jp: "影の立役者",
    descriptionEn:
      "Who quietly made a huge difference this year — the behind-the-scenes hero whose work often goes unnoticed but never unappreciated?",
    descriptionJp:
      "表に出なくても大きな差を生んだ人。気づかれにくいところで支え続けた、影の立役者は誰？",
    image: `${BASE}photos/categories/unsung-hero.jpg`,
    isNew: true,
  },
];

/** Bilingual award title shown in either language UI */
export function categoryTitle(cat: Category): string {
  return `${cat.en} ｜ ${cat.jp}`;
}

export const SHOUTOUT_CHIPS_EN = [
  "🙌 Always has my back",
  "💚 Clients adore them",
  "🧩 Team glue",
  "⚡ Came through in a clutch",
  "😄 Makes work fun",
  "🤫 Quietly excellent",
  "🚀 Levels everyone up",
  "🎯 Owns the details",
  "🫶 Inclusive & kind",
  "🧠 Sharp problem-solver",
  "📣 Brings the energy",
  "🛠️ Fixes what others miss",
  "🌟 Sets the bar high",
  "🤝 Cross-team connector",
  "🔥 Goes the extra mile",
  "💡 Fresh ideas weekly",
  "🛡️ Calm under pressure",
  "🎉 Culture booster",
  "📅 Keeps us organized",
  "💬 Clear communicator",
  "🏆 Raises the win rate",
  "🌱 Mentors with patience",
  "🪄 Makes hard look easy",
  "🍣 Treats the team",
] as const;

export const SHOUTOUT_CHIPS_JP = [
  "🙌 いつも助けてくれる",
  "💚 お客様に愛される",
  "🧩 チームの要",
  "⚡ ピンチで決めた",
  "😄 場を明るくする",
  "🤫 静かなる実力者",
  "🚀 みんなを成長させる",
  "🎯 細部まで丁寧",
  "🫶 やさしくインクルーシブ",
  "🧠 問題解決がうまい",
  "📣 エネルギー満点",
  "🛠️ 気づかない穴を埋める",
  "🌟 基準を上げる人",
  "🤝 部署をつなぐ",
  "🔥 もう一歩踏み込む",
  "💡 毎週アイデアが出る",
  "🛡️ プレッシャーに強い",
  "🎉 カルチャーを盛り上げる",
  "📅 段取り上手",
  "💬 伝え方がクリア",
  "🏆 勝率を上げる",
  "🌱 やさしく育ててくれる",
  "🪄 難しいことを簡単に",
  "🍣 チームをご馳走する",
] as const;
