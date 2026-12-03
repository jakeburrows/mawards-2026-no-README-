export type Lang = "en" | "jp";

const copy = {
  brand: { en: "M|AWARDS", jp: "M|AWARDS" },
  year: { en: "2026", jp: "2026" },
  tagline: {
    en: "Celebrate the people who made this year a little brighter.",
    jp: "あなたの一票が、今年の東京オフィスの「伝説」を決める。",
  },
  heroLede: {
    en: "The Tokyo office peer awards: one ballot, 11 categories, and no voting for yourself.",
    jp: "東京オフィスのメンバー同士で贈るアワードです。全11部門、自分への投票はできません。",
  },
  langToggle: { en: "日本語", jp: "English" },
  passwordTitle: { en: "Office password", jp: "オフィスパスワード" },
  passwordHint: {
    en: "Everyone uses the same password, so we're trusting you to play fair.",
    jp: "パスワードは全員共通です。良識ある投票をお願いします！",
  },
  passwordPlaceholder: { en: "Enter password", jp: "パスワードを入力" },
  enter: { en: "Start voting", jp: "投票をはじめる" },
  badPassword: { en: "Nope — try again.", jp: "パスワードが違います。" },
  gateLockedAfterVote: {
    en: "This device already submitted a ballot. Use the revote password to open voting again.",
    jp: "この端末ではすでに投票済みです。再度開くには再投票パスワードを入力してください。",
  },
  closedTitle: { en: "Voting is closed", jp: "投票は終了しました" },
  closedBody: {
    en: "Thanks for making someone’s year brighter. Results coming soon.",
    jp: "ご投票ありがとうございました。結果発表をお楽しみに。",
  },
  closes: { en: "Voting closes Dec 11 (JST)", jp: "締切：12月11日（JST）" },
  whoYou: { en: "Your voter ID", jp: "投票者ID" },
  whoYouHint: {
    en: "Pick your name to get your voter ID (MW-##). It only proves you voted — never which awards you chose.",
    jp: "自分の名前を選ぶと投票者ID（MW-##）が付きます。投票した事実のみ記録され、誰に投票したかは匿名です。",
  },
  yourName: { en: "Your name + voter ID", jp: "お名前＋投票者ID" },
  selectPerson: { en: "Select your name…", jp: "自分の名前を選択…" },
  voteFor: { en: "Select nominee…", jp: "投票先を選択…" },
  selectNominee: { en: "Select a nominee…", jp: "ノミネートを選択…" },
  department: { en: "Department", jp: "部署" },
  allDepts: { en: "All departments", jp: "全部署" },
  alumni: { en: "Past winner", jp: "過去の受賞" },
  pastWinnerTag: { en: "past winner", jp: "過去の受賞者" },
  rookieOnly: {
    en: "2026 joiners only",
    jp: "2026年入社の方のみ",
  },
  shoutoutsTitle: {
    en: "Shout-outs (optional) / up to 3",
    jp: "シャウトアウト（任意）／最大3件まで",
  },
  shoutoutsHint: {
    en: "",
    jp: "",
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
  progress: { en: "Answered", jp: "回答済み" },
  submit: { en: "Submit my votes", jp: "投票を送信" },
  submitting: { en: "Sending…", jp: "送信中…" },
  saveDraft: { en: "Save draft", jp: "下書きを保存" },
  draftSaved: {
    en: "Draft saved on this device — safe to refresh.",
    jp: "この端末に下書きを保存しました。リロードしても消えません。",
  },
  required: {
    en: "Pick someone for every category (and yourself).",
    jp: "すべてのカテゴリと「あなた」を選んでください。",
  },
  selfVote: {
    en: "You can’t vote for yourself — pick someone else.",
    jp: "自分への投票はできません。別の人を選んでください。",
  },
  alreadyVoted: {
    en: "This person already voted on this device. Enter the revote password to submit again.",
    jp: "この方はすでにこの端末から投票済みです。再投票するには再投票パスワードを入力してください。",
  },
  revotePasswordTitle: {
    en: "Revote password",
    jp: "再投票パスワード",
  },
  revotePasswordHint: {
    en: "Required to submit again for someone who already voted on this device.",
    jp: "この端末ですでに投票した人の再送信には必須です。",
  },
  successTitle: { en: "Ballot locked in", jp: "投票完了！" },
  successBody: {
    en: "Thanks — your votes are in. See you at the reveal.",
    jp: "ありがとうございました。結果発表でお会いしましょう。",
  },
  successEmailOk: {
    en: "If this was the first ballot ever, check jake.burrows@meltwater.com for a FormSubmit “Activate” email and click it — then future ballots will email through.",
    jp: "初めての送信の場合は jake.burrows@meltwater.com に FormSubmit の「Activate」メールが届いているので、リンクを開いて有効化してください。以降の投票メールが届くようになります。",
  },
  successEmailWarn: {
    en: "Email may be delayed (FormSubmit is often slow). Your vote is still locked on this device.",
    jp: "メールが遅れることがあります（FormSubmitは遅延しやすいです）。この端末では投票済みとしてロックされています。",
  },
  errorGeneric: {
    en: "Something went wrong. Try again in a moment.",
    jp: "送信に失敗しました。少し待って再試行してください。",
  },
} as const;

export type CopyKey = keyof typeof copy;

export function t(key: CopyKey, lang: Lang): string {
  return copy[key][lang];
}
