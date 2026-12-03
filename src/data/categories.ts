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
    en: "Super Hero Sidekick",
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
    id: "ping-pong",
    order: 7,
    en: "Ping Pong Award",
    jp: "卓球賞",
    descriptionEn:
      "Who ruled the office ping pong table this year — skill, competitiveness, or just making every match legendary?",
    descriptionJp:
      "オフィス卓球台の覇者。強さでも、熱量でも、試合を伝説にする面白さでも。「卓球といえばこの人」は誰？",
    image: `${BASE}photos/categories/ping-pong.jpg`,
    isNew: true,
  },
  {
    id: "whph",
    order: 8,
    en: "Work Hard Play Hard",
    jp: "ワークハード・プレイハード賞",
    descriptionEn:
      "Who brought full energy to both the grind and the fun — closing strong and still showing up for the team outside pure work mode?",
    descriptionJp:
      "仕事も遊びも全力。しっかり成果を出しつつ、オフの場やチームの楽しさにも全力だった人は誰？",
    image: `${BASE}photos/categories/whph.jpg`,
  },
  {
    id: "clutch",
    order: 9,
    en: "Clutch Award",
    jp: "クラッチ賞",
    descriptionEn:
      "Who came through in a pinch — the person who delivered when the stakes were high, time was short, or everything almost went sideways?",
    descriptionJp:
      "ここ一番の場面で決めてくれた人。締切直前、トラブル、大一番など、いざという時に頼りになった人は誰？",
    image: `${BASE}photos/categories/clutch.jpg`,
    isNew: true,
  },
  {
    id: "emoji",
    order: 10,
    en: "Best Emoji User",
    jp: "ベスト絵文字賞",
    descriptionEn:
      "Who has the best Slack emoji game — perfect reactions, legendary custom energy, or comedy timing that makes threads better?",
    descriptionJp:
      "Slack絵文字の達人。反応のうまさ、カスタム絵文字、スレを明るくするセンス。「絵文字といえばこの人」は誰？",
    image: `${BASE}photos/categories/emoji.jpg`,
    isNew: true,
  },
  {
    id: "calendar-ghost",
    order: 11,
    en: "Calendar Ghost Award",
    jp: "カレンダー未応答賞",
    descriptionEn:
      "Who mysteriously never hits Accept / Decline on calendar invites? (Fun category — vote with love, not rage.)",
    descriptionJp:
      "カレンダー招待に返信しない人（ネタ枠）。愛を込めて投票してください（怒りはなしで！）",
    image: `${BASE}photos/categories/calendar-ghost.jpg`,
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
