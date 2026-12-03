import { useMemo, useState, useEffect } from "react";
import { CATEGORIES, SHOUTOUT_CHIPS_EN, SHOUTOUT_CHIPS_JP } from "./data/categories";
import { DEFAULT_VOTE_PASSWORD, isVotingOpen, VOTING_CLOSES_AT } from "./data/config";
import { PEOPLE, peopleForCategory } from "./data/people";
import { PersonSelect } from "./components/PersonSelect";
import { PhotoSlideshow } from "./components/PhotoSlideshow";
import { submitBallot } from "./lib/submitBallot";
import { t, type Lang } from "./i18n";
import "./App.css";

type Shoutout = { personId: string; note: string };

type Phase = "gate" | "ballot" | "done";

const BASE = import.meta.env.BASE_URL;

/** Confirmed 2026 photos only (MarkeZine Day Autumn 2026 + 2026 brand campaign). */
const PHOTO = {
  hall: `${BASE}photos/mz-2026-hall.jpg`,
  foyer: `${BASE}photos/mz-2026-foyer.jpg`,
  crowd: `${BASE}photos/mz-2026-crowd.jpg`,
  queue: `${BASE}photos/mz-2026-queue.jpg`,
  timesSquare: `${BASE}photos/mw-2026-times-square.jpg`,
  nasdaq: `${BASE}photos/mw-2026-nasdaq.jpg`,
} as const;

const HERO_SLIDES = [
  PHOTO.timesSquare,
  PHOTO.hall,
  PHOTO.foyer,
  PHOTO.crowd,
] as const;

const LEFT_RAIL = [PHOTO.foyer, PHOTO.queue, PHOTO.hall] as const;
const RIGHT_RAIL = [PHOTO.crowd, PHOTO.nasdaq, PHOTO.timesSquare] as const;

const SIDEBAR_PHOTOS = [
  PHOTO.foyer,
  PHOTO.hall,
  PHOTO.crowd,
  PHOTO.queue,
  PHOTO.timesSquare,
] as const;

function initialVotes(): Record<string, string> {
  return Object.fromEntries(CATEGORIES.map((c) => [c.id, ""]));
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() =>
    typeof navigator !== "undefined" && navigator.language.startsWith("ja")
      ? "jp"
      : "en",
  );
  const [phase, setPhase] = useState<Phase>("gate");
  const [password, setPassword] = useState("");
  const [gateError, setGateError] = useState("");
  const [voterId, setVoterId] = useState("");
  const [votes, setVotes] = useState<Record<string, string>>(initialVotes);
  const [shoutouts, setShoutouts] = useState<Shoutout[]>([]);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [open, setOpen] = useState(isVotingOpen());

  useEffect(() => {
    const id = window.setInterval(() => setOpen(isVotingOpen()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const filled = useMemo(
    () => CATEGORIES.filter((c) => Boolean(votes[c.id])).length,
    [votes],
  );

  const chips = lang === "jp" ? SHOUTOUT_CHIPS_JP : SHOUTOUT_CHIPS_EN;

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (password.trim() === DEFAULT_VOTE_PASSWORD) {
      setGateError("");
      setPhase("ballot");
    } else {
      setGateError(t("badPassword", lang));
    }
  }

  function setVote(categoryId: string, personId: string) {
    setVotes((prev) => ({ ...prev, [categoryId]: personId }));
    setSubmitError("");
  }

  function addShoutout() {
    if (shoutouts.length >= 3) return;
    setShoutouts((s) => [...s, { personId: "", note: "" }]);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!voterId || filled < CATEGORIES.length) {
      setSubmitError(t("required", lang));
      return;
    }
    for (const c of CATEGORIES) {
      if (votes[c.id] === voterId) {
        setSubmitError(t("selfVote", lang));
        return;
      }
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      await submitBallot({
        voterId,
        votes,
        shoutouts: shoutouts.filter((s) => s.personId),
        lang,
      });
      setPhase("done");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("Self-vote")) setSubmitError(t("selfVote", lang));
      else if (msg.includes("closed")) setOpen(false);
      else setSubmitError(t("errorGeneric", lang));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app" data-lang={lang}>
      <div className="atmosphere" aria-hidden="true">
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="grain" />
        <div className="lights">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      </div>

      <header className="topbar">
        <button
          type="button"
          className="lang-toggle"
          onClick={() => setLang((l) => (l === "en" ? "jp" : "en"))}
        >
          {t("langToggle", lang)}
        </button>
        <p className="closes">{t("closes", lang)}</p>
      </header>

      {!open ? (
        <main className="hero closed">
          <p className="brand">
            {t("brand", lang)} <span>{t("year", lang)}</span>
          </p>
          <h1>{t("closedTitle", lang)}</h1>
          <p className="lede">{t("closedBody", lang)}</p>
        </main>
      ) : phase === "gate" ? (
        <main className="hero">
          <div className="hero-copy">
            <p className="brand reveal">
              {t("brand", lang)} <span>{t("year", lang)}</span>
            </p>
            <h1 className="reveal delay-1">{t("tagline", lang)}</h1>
            <p className="lede reveal delay-2">
              {lang === "en"
                ? "Tokyo office peer awards — one ballot, eleven categories, zero self-votes."
                : "東京オフィスのピア賞。11カテゴリ、自分への投票なし。"}
            </p>
            <form className="gate reveal delay-3" onSubmit={unlock}>
              <label>
                <span>{t("passwordTitle", lang)}</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder={t("passwordPlaceholder", lang)}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>
              <p className="hint">{t("passwordHint", lang)}</p>
              {gateError ? <p className="error">{gateError}</p> : null}
              <button type="submit" className="cta">
                {t("enter", lang)}
              </button>
            </form>
          </div>
          <div className="hero-plane" aria-hidden="true">
            <div className="hero-photo-frame">
              <PhotoSlideshow
                photos={HERO_SLIDES}
                className="hero-slideshow"
                imgClassName="hero-photo"
              />
              <p className="hero-photo-caption">2026</p>
            </div>
          </div>
        </main>
      ) : phase === "done" ? (
        <main className="hero done">
          <p className="brand">
            {t("brand", lang)} <span>{t("year", lang)}</span>
          </p>
          <h1>{t("successTitle", lang)}</h1>
          <p className="lede">{t("successBody", lang)}</p>
        </main>
      ) : (
        <main className="ballot">
          <aside className="ballot-rail left" aria-hidden="true">
            {LEFT_RAIL.map((src, i) => (
              <PhotoSlideshow
                key={`left-${i}`}
                photos={[
                  src,
                  SIDEBAR_PHOTOS[(i + 2) % SIDEBAR_PHOTOS.length],
                  SIDEBAR_PHOTOS[(i + 4) % SIDEBAR_PHOTOS.length],
                ]}
                intervalMs={4800 + i * 700}
                className="rail-slideshow"
                imgClassName="rail-photo"
              />
            ))}
          </aside>

          <div className="ballot-core">
            <div className="ballot-intro">
              <p className="brand compact">
                {t("brand", lang)} <span>{t("year", lang)}</span>
              </p>
              <p className="progress">
                {t("progress", lang)}: {filled}/{CATEGORIES.length}
              </p>
            </div>

            <div className="ballot-strip" aria-hidden="true">
              {SIDEBAR_PHOTOS.map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </div>

            <form onSubmit={submit}>
              <section className="voter-block">
                <h2>{t("whoYou", lang)}</h2>
                <p className="hint">{t("whoYouHint", lang)}</p>
                <label className="field-label">
                  <span>{t("yourName", lang)}</span>
                  <select
                    value={voterId}
                    onChange={(e) => setVoterId(e.target.value)}
                    required
                  >
                    <option value="">{t("selectPerson", lang)}</option>
                    {peopleForCategory().map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {p.department}
                      </option>
                    ))}
                  </select>
                </label>
              </section>

              {CATEGORIES.map((cat, idx) => (
                <section
                  key={cat.id}
                  className={`category tone-${cat.tone}`}
                  id={cat.id}
                >
                  <div
                    className="cat-side-photo"
                    style={
                      {
                        "--side-photo": `url(${SIDEBAR_PHOTOS[idx % SIDEBAR_PHOTOS.length]})`,
                      } as React.CSSProperties
                    }
                    aria-hidden="true"
                  />
                  <div className="cat-body">
                    <div className="cat-head">
                      <p className="cat-tone">
                        {cat.tone === "fun" ? t("fun", lang) : t("culture", lang)}
                      </p>
                      <h2>{lang === "jp" ? cat.jp : cat.en}</h2>
                      <p className="cat-desc">
                        {lang === "jp" ? cat.descriptionJp : cat.descriptionEn}
                      </p>
                      {cat.rookiesOnly ? (
                        <p className="rookie-flag">{t("rookieOnly", lang)}</p>
                      ) : null}
                    </div>
                    <PersonSelect
                      lang={lang}
                      value={votes[cat.id]}
                      onChange={(id) => setVote(cat.id, id)}
                      excludeId={voterId || undefined}
                      rookiesOnly={cat.rookiesOnly}
                    />
                  </div>
                </section>
              ))}

              <section className="shoutouts">
                <h2>{t("shoutoutsTitle", lang)}</h2>
                <p className="hint">{t("shoutoutsHint", lang)}</p>
                {shoutouts.map((s, idx) => (
                  <div className="shoutout-row" key={idx}>
                    <label className="field-label">
                      <span>{t("shoutoutPerson", lang)}</span>
                      <select
                        value={s.personId}
                        onChange={(e) => {
                          const next = [...shoutouts];
                          next[idx] = { ...next[idx], personId: e.target.value };
                          setShoutouts(next);
                        }}
                      >
                        <option value="">{t("selectNominee", lang)}</option>
                        {PEOPLE.filter((p) => p.id !== voterId).map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field-label grow">
                      <span>{t("shoutoutNote", lang)}</span>
                      <input
                        type="text"
                        maxLength={280}
                        placeholder={t("shoutoutNotePh", lang)}
                        value={s.note}
                        onChange={(e) => {
                          const next = [...shoutouts];
                          next[idx] = { ...next[idx], note: e.target.value };
                          setShoutouts(next);
                        }}
                      />
                    </label>
                    <div className="chip-row" aria-label={t("chips", lang)}>
                      {chips.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          className="chip"
                          onClick={() => {
                            const next = [...shoutouts];
                            next[idx] = { ...next[idx], note: chip };
                            setShoutouts(next);
                          }}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="linkish"
                      onClick={() =>
                        setShoutouts((list) => list.filter((_, i) => i !== idx))
                      }
                    >
                      {t("remove", lang)}
                    </button>
                  </div>
                ))}
                {shoutouts.length < 3 ? (
                  <button type="button" className="secondary" onClick={addShoutout}>
                    {t("addShoutout", lang)}
                  </button>
                ) : null}
              </section>

              {submitError ? <p className="error">{submitError}</p> : null}

              <div className="submit-bar">
                <button type="submit" className="cta" disabled={submitting}>
                  {submitting ? t("submitting", lang) : t("submit", lang)}
                </button>
                <p className="hint">
                  {t("closes", lang)} ·{" "}
                  {VOTING_CLOSES_AT.toLocaleString(
                    lang === "jp" ? "ja-JP" : "en-US",
                    { timeZone: "Asia/Tokyo" },
                  )}
                </p>
              </div>
            </form>
          </div>

          <aside className="ballot-rail right" aria-hidden="true">
            {RIGHT_RAIL.map((src, i) => (
              <PhotoSlideshow
                key={`right-${i}`}
                photos={[
                  src,
                  SIDEBAR_PHOTOS[(i + 1) % SIDEBAR_PHOTOS.length],
                  SIDEBAR_PHOTOS[(i + 3) % SIDEBAR_PHOTOS.length],
                ]}
                intervalMs={5200 + i * 650}
                className="rail-slideshow"
                imgClassName="rail-photo"
              />
            ))}
          </aside>
        </main>
      )}
    </div>
  );
}
