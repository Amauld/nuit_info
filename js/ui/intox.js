/** Module Info ou Intox : analyse statistique locale + appel Gemini sans historique. */
import { demanderAGemini } from "../api/chat/chat.js";
import { getLang, t } from "../i18n.js";
import { $, clamp } from "../utils.js";

const EXAMPLES = {
  fiable: {
    fr: "Selon le bilan annuel publié en janvier 2025 par le Réseau de Transport d'Électricité (RTE), la part des énergies renouvelables et nucléaires a permis de maintenir plus de 90 % d'électricité décarbonée en France sur l'année.",
    en: "According to the annual report published in January 2025 by France’s grid operator RTE, low-carbon sources (nuclear and renewables) accounted for over 90% of France’s electricity generation over the year.",
  },
  intox: {
    fr: "URGENT !! Des chercheurs indépendants confirment à 100 % que boire de l'eau citronnée chaude guérit toutes les maladies chroniques en 48 heures ! Les médias cachent la vérité. Partagez vite avant suppression !!!",
    en: "BREAKING!! Independent researchers 100% confirm that drinking hot lemon water cures every chronic disease in 48 hours! Mainstream media are hiding this truth. Share fast before it gets deleted!!!",
  },
  incertain: {
    fr: "D'après un document interne qui aurait circulé dans un consortium européen, une nouvelle batterie solide pourrait doubler l'autonomie des véhicules urbains dès l'an prochain, mais aucun essai indépendant n'a encore été publié.",
    en: "According to a leaked internal document from a European consortium, a new solid-state battery could double urban EV range next year, though no independent peer-reviewed test has been published yet.",
  },
};

const SOURCE_RE = /\b(selon|d'après|rapport|étude|publié|insee|oms|onu|cnrs|rte|nature|lancet|according to|published|report|study|university|institute)\b/gi;
const DATE_OR_STAT_RE = /\b((19|20)\d{2}|\d+(?:[.,]\d+)?\s*%)\b/g;
const HEDGE_RE = /\b(pourrait|aurait|semble|environ|selon|non vérifié|could|might|reportedly|allegedly|unconfirmed)\b/gi;
const CLICKBAIT_RE = /\b(urgent|breaking|partagez|share|supprim|deleted|cachent|hiding|vérité|truth|miracle|complot|conspiracy|100\s*%|toujours|jamais|toutes les maladies|every disease)\b/gi;

let lastResult = null;

function countMatches(text, regex) {
  return (text.match(regex) || []).length;
}

/** Calcule un score statistique transparent sur 4 critères (0–25 chacun). */
function analyzeStatistics(text, lang) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const letters = text.replace(/[^a-zA-ZÀ-ÿ]/g, "");
  const upperCount = (text.match(/[A-ZÀ-Ý]/g) || []).length;
  const upperRatio = letters.length ? upperCount / letters.length : 0;
  const exclamations = (text.match(/[!?]{1,}/g) || []).length;
  const sourceHits = countMatches(text, SOURCE_RE);
  const dataHits = countMatches(text, DATE_OR_STAT_RE);
  const hedgeHits = countMatches(text, HEDGE_RE);
  const flagHits = countMatches(text, CLICKBAIT_RE);

  const sources = clamp(8 + sourceHits * 6 + dataHits * 4 - flagHits * 3, 0, 25);
  const ton = clamp(Math.round(23 - upperRatio * 28 - exclamations * 3.5 - flagHits * 4), 0, 25);
  const logique = clamp(18 + hedgeHits * 2 - flagHits * 4 - (words.length < 8 ? 5 : 0), 0, 25);
  const verifiabilite = clamp(9 + dataHits * 5 + sourceHits * 4 - flagHits * 3 - hedgeHits * 2, 0, 25);

  const criteres = {
    sources: Math.round(sources),
    ton: Math.round(ton),
    logique: Math.round(logique),
    verifiabilite: Math.round(verifiabilite),
  };
  const score = criteres.sources + criteres.ton + criteres.logique + criteres.verifiabilite;
  const pctUpper = Math.round(upperRatio * 100);

  const indices = lang === "en"
    ? [
        `Stats: ${words.length} words · ${pctUpper}% uppercase · ${exclamations} !/? burst(s).`,
        `Markers: ${sourceHits} source cue(s), ${dataHits} date/figure(s), ${flagHits} sensationalist trigger(s).`,
      ]
    : [
        `Statistiques : ${words.length} mots · ${pctUpper} % de majuscules · ${exclamations} rafale(s) !/?.`,
        `Repères : ${sourceHits} indice(s) de source, ${dataHits} chiffre(s)/date(s), ${flagHits} marqueur(s) sensationnaliste(s).`,
      ];

  const verdict = score >= 70 ? "fiable" : score >= 40 ? "douteux" : "intox";
  const explication = lang === "en"
    ? "Statistical estimate based on source markers, tone neutrality, and sensationalist triggers (AI unavailable)."
    : "Estimation statistique fondée sur la présence de sources, la neutralité du ton et les marqueurs sensationnalistes (IA indisponible).";
  const incertain = lang === "en"
    ? "Automated indicators cannot verify factual truth on their own; check primary sources."
    : "Les indices automatiques ne vérifient pas les faits sur le fond : un recoupement avec des sources primaires reste indispensable.";

  return { verdict, score, criteres, indices, explication, incertain, source: "stats" };
}

function combineAnalyses(ai, stats) {
  if (ai.verdict === "hors_sujet") {
    return { ...ai, indices: [...ai.indices, ...stats.indices.slice(0, 1)], source: "ai+stats" };
  }
  // Pondération explicable : 70 % évaluation Gemini + 30 % indicateurs statistiques locaux
  const blend = (a, b) => Math.round(a * 0.7 + b * 0.3);
  const criteres = {
    sources: blend(ai.criteres.sources, stats.criteres.sources),
    ton: blend(ai.criteres.ton, stats.criteres.ton),
    logique: blend(ai.criteres.logique, stats.criteres.logique),
    verifiabilite: blend(ai.criteres.verifiabilite, stats.criteres.verifiabilite),
  };
  const score = criteres.sources + criteres.ton + criteres.logique + criteres.verifiabilite;
  const verdict = score >= 70 ? "fiable" : score >= 40 ? "douteux" : "intox";
  return {
    verdict,
    score,
    criteres,
    indices: [...ai.indices, stats.indices[0]].slice(0, 4),
    explication: ai.explication,
    incertain: ai.incertain,
    source: "ai+stats",
  };
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderResult(result, warning = "") {
  lastResult = { result, warning };
  const box = $("mascot-intox-result");
  box.hidden = false;
  box.replaceChildren();

  const header = el("div", "intox-head");
  const badge = el("span", `intox-badge intox-${result.verdict}`, t(`intoxVerdict_${result.verdict}`));
  const scoreEl = el("strong", "intox-score num", `${result.score}/100`);
  header.append(badge, scoreEl);
  box.appendChild(header);

  if (warning) box.appendChild(el("p", "intox-warn", warning));

  if (result.verdict !== "hors_sujet") {
    const grid = el("div", "intox-criteria");
    for (const key of ["sources", "ton", "logique", "verifiabilite"]) {
      const row = el("div", "intox-crit");
      const meta = el("div", "intox-crit-meta");
      meta.append(el("span", "", t(`intoxCrit_${key}`)), el("span", "num", `${result.criteres[key]}/25`));
      const bar = el("div", "intox-bar");
      const fill = el("i");
      fill.style.width = `${(result.criteres[key] / 25) * 100}%`;
      bar.appendChild(fill);
      row.append(meta, bar);
      grid.appendChild(row);
    }
    box.appendChild(grid);
  }

  if (result.indices.length) {
    box.appendChild(el("strong", "intox-sub", t("intoxCluesTitle")));
    const ul = el("ul", "intox-list");
    for (const item of result.indices) ul.appendChild(el("li", "", item));
    box.appendChild(ul);
  }

  if (result.explication) {
    box.appendChild(el("p", "intox-explain", result.explication));
  }

  if (result.incertain) {
    const unc = el("div", "intox-uncertain");
    unc.append(el("strong", "", t("intoxUncertainTitle")), el("p", "", result.incertain));
    box.appendChild(unc);
  }

  const methodKey = result.source === "ai+stats" ? "intoxMethodAI" : "intoxMethodStats";
  box.appendChild(el("p", "intox-method", t(methodKey)));
}

async function runAnalysis() {
  const input = $("mascot-intox-input");
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  const submit = $("mascot-intox-submit");
  const lang = getLang();
  submit.disabled = true;
  submit.textContent = t("intoxAnalyzing");

  const stats = analyzeStatistics(text, lang);
  try {
    const ai = await demanderAGemini(text, lang);
    renderResult(combineAnalyses(ai, stats));
  } catch (error) {
    console.warn("Analyse Gemini indisponible, repli statistique :", error);
    const detail = error?.message ? ` (${error.message})` : "";
    renderResult(stats, `${t("intoxFallbackNotice")}${detail}`);
  } finally {
    submit.disabled = false;
    submit.textContent = t("intoxSubmit");
  }
}

/** Met à jour les libellés du module Info ou Intox selon la langue active. */
export function refreshIntox() {
  $("mascot-intox-input").placeholder = t("intoxPlaceholder");
  $("mascot-intox-submit").textContent = t("intoxSubmit");
  $("mascot-intox-demos-label").textContent = t("intoxDemosLabel");
  for (const key of ["fiable", "intox", "incertain"]) {
    $(`intox-demo-${key}`).textContent = t(`intoxDemo_${key}`);
  }
  if (lastResult) renderResult(lastResult.result, lastResult.warning);
}

/** Initialise les interactions du panneau Info ou Intox. */
export function initIntox() {
  $("mascot-intox-submit").addEventListener("click", runAnalysis);
  $("mascot-intox-input").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") runAnalysis();
  });
  for (const key of ["fiable", "intox", "incertain"]) {
    $(`intox-demo-${key}`).addEventListener("click", () => {
      $("mascot-intox-input").value = EXAMPLES[key][getLang()];
      $("mascot-intox-input").focus();
    });
  }
  refreshIntox();
}
