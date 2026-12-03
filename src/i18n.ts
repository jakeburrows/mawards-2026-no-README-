export type Lang = "en" | "jp";

const copy = {
  brand: { en: "M|AWARDS", jp: "M|AWARDS" },
  year: { en: "2026", jp: "2026" },
  tagline: {
    en: "Peer shout-outs that make someone’s year a little brighter.",
    jp: "あなたの一票で、今年のオフィスの“伝説”が決まります。",
  },
  langToggle: { en: "日本語", jp: "English" },
  passwordTitle: { en: "Office password", jp: "オフィスパスワード" },
  passwordHint: {
    en: "Same password for everyone — honor system.",
    jp: "全員共通のパスワードです（オナーシステム）。",
  },
  passwordPlaceholder: { en: "Enter password", jp: "パスワードを入力" },
  enter: { en: "Enter the awards", jp: "投票をはじめる" },
  badPassword: { en: "Nope — try again.", jp: "パスワードが違います。" },
  closedTitle: { en: "Voting is closed", jp: "投票は終了しました" },
  closedBody: {
    en: "Thanks for making someone’s year brighter. Results coming soon.",
    jp: "ご投票ありがとうございました。結果発表をお楽しみに。",
  },
  closes: { en: "Closes Dec 11 (JST)", jp: "締切：12月11日（JST）" },
  whoYou: { en: "Who are you?", jp: "あなたは誰ですか？" },
  whoYouHint: {
    en: "Used only to block self-votes. Answers stay anonymous.",
    jp: "自分への投票を防ぐためだけに使います。回答は匿名です。",
  },
  yourName: { en: "Your name", jp: "あなたの名前" },
  selectPerson: { en: "Select your name…", jp: "自分の名前を選択…" },
  voteFor: { en: "Vote for…", jp: "投票する人…" },
  selectNominee: { en: "Select a nominee…", jp: "ノミネートを選択…" },
  department: { en: "Department", jp: "部署" },
  allDepts: { en: "All departments", jp: "全部署" },
  alumni: { en: "Past winner", jp: "過去の受賞" },
  pastWinnerTag: { en: "past winner", jp: "過去の受賞者" },
  rookieOnly: {
    en: "2026 rookies only",
    jp: "2026年入社ルーキーのみ",
  },
  shoutoutsTitle: {
    en: "Optional shout-outs",
    jp: "任意のシャウトアウト",
  },
  shoutoutsHint: {
    en: "Add up to 3 extra cheers — totally optional.",
    jp: "最大3件まで。任意です。",
  },
  shoutoutPerson: { en: "Person", jp: "人" },
  shoutoutNote: { en: "Why?", jp: "理由" },
  shoutoutNotePh: {
    en: "A short note…",
    jp: "ひとこと…",
  },
  addShoutout: { en: "Add shout-out", jp: "追加" },
  remove: { en: "Remove", jp: "削除" },
  chips: { en: "Quick chips", jp: "クイック選択" },
  progress: { en: "Categories filled", jp: "入力済みカテゴリ" },
  submit: { en: "Submit my votes", jp: "投票を送信" },
  submitting: { en: "Sending…", jp: "送信中…" },
  required: {
    en: "Pick someone for every category (and yourself).",
    jp: "すべてのカテゴリと「あなた」を選んでください。",
  },
  selfVote: {
    en: "You can’t vote for yourself — pick someone else.",
    jp: "自分への投票はできません。別の人を選んでください。",
  },
  successTitle: { en: "Ballot locked in", jp: "投票完了！" },
  successBody: {
    en: "Thanks — your votes are in. See you at the reveal.",
    jp: "ありがとうございました。結果発表でお会いしましょう。",
  },
  errorGeneric: {
    en: "Something went wrong. Try again in a moment.",
    jp: "送信に失敗しました。少し待って再試行してください。",
  },
  culture: { en: "Culture", jp: "カルチャー" },
  fun: { en: "Fun", jp: "ネタ枠" },
} as const;

export type CopyKey = keyof typeof copy;

export function t(key: CopyKey, lang: Lang): string {
  return copy[key][lang];
}
