import { useMemo, useState } from "react";
import {
  DEPARTMENT_ORDER,
  awardForCategory,
  peopleForCategory,
  type Person,
} from "../data/people";
import type { Lang } from "../i18n";
import { t } from "../i18n";

type Props = {
  lang: Lang;
  value: string;
  onChange: (id: string) => void;
  excludeId?: string;
  rookiesOnly?: boolean;
  /** Current award category — trophies only show for matching past wins */
  categoryId: string;
  id?: string;
};

function optionLabel(p: Person, lang: Lang, categoryId: string): string {
  const award = awardForCategory(p, categoryId);
  const base = `${p.name} — ${p.title}`;
  if (!award) return base;
  return `🏆 ${base} · ${t("pastWinnerTag", lang)}`;
}

export function PersonSelect({
  lang,
  value,
  onChange,
  excludeId,
  rookiesOnly,
  categoryId,
  id,
}: Props) {
  const [dept, setDept] = useState<string>("");

  const people = useMemo(() => {
    let list = peopleForCategory(rookiesOnly);
    if (excludeId) list = list.filter((p) => p.id !== excludeId);
    if (dept) list = list.filter((p) => p.department === dept);
    return list;
  }, [rookiesOnly, excludeId, dept]);

  const depts = useMemo(() => {
    const present = new Set(
      peopleForCategory(rookiesOnly)
        .filter((p) => p.id !== excludeId)
        .map((p) => p.department),
    );
    return DEPARTMENT_ORDER.filter((d) => present.has(d));
  }, [rookiesOnly, excludeId]);

  const selected: Person | undefined = peopleForCategory(rookiesOnly).find(
    (p) => p.id === value,
  );
  const selectedAward = selected
    ? awardForCategory(selected, categoryId)
    : undefined;

  return (
    <div className="person-select">
      <label className="field-label">
        <span>{t("department", lang)}</span>
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          aria-label={t("department", lang)}
        >
          <option value="">{t("allDepts", lang)}</option>
          {depts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>
      <label className="field-label">
        <span>{t("voteFor", lang)}</span>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
        >
          <option value="">{t("selectNominee", lang)}</option>
          {people.map((p) => (
            <option key={p.id} value={p.id}>
              {optionLabel(p, lang, categoryId)}
            </option>
          ))}
        </select>
      </label>
      {selectedAward ? (
        <p className="alumni-note">
          🏆 {t("alumni", lang)}:{" "}
          {lang === "jp" ? selectedAward.labelJp : selectedAward.labelEn}
        </p>
      ) : null}
    </div>
  );
}
