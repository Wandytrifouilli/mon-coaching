// Charges en % d'une référence de l'athlète (partagé entre l'espace coach et l'app client).
// Références : tests de la fiche (1RM squat / couché / soulevé, FCmax, VMA) et tous les 1RM
// renseignés dans les Performances (front squat, militaire, tractions lestées, snatch…).
// Un % ne donne une charge que si le 1RM a été renseigné pour cet athlète ; sinon on affiche le % seul.
import { PERF_GROUPS, bestOf, bodyweight } from "./perfCatalog.js";

// Les 3 mouvements historiques gardent leur id (programmes existants) et lisent d'abord la fiche tests
const LEGACY = { back_squat: "1rm_squat", bench: "1rm_bench", deadlift: "1rm_sdt" };

const NONE = { id: "none", label: "—", group: "", unit: "" };
const TESTS = [
  { id: "1rm_squat", label: "% 1RM Squat", short: "1RM Squat", group: "Force", testKey: "rm_squat", perf: "back_squat", unit: "kg" },
  { id: "1rm_bench", label: "% 1RM Bench", short: "1RM Bench", group: "Force", testKey: "rm_bench", perf: "bench", unit: "kg" },
  { id: "1rm_sdt", label: "% 1RM SDT", short: "1RM SDT", group: "Force", testKey: "rm_sdt", perf: "deadlift", unit: "kg" },
];
const CARDIO = [
  { id: "fcmax", label: "% FCmax", short: "FCmax", group: "Cardio", testKey: "fcmax", unit: "bpm" },
  { id: "vma", label: "% VMA", short: "VMA", group: "Cardio", testKey: "vma", unit: "km/h" },
];
// Un 1RM par mouvement chargé des Performances (Force et Haltéro)
const PERF_REFS = PERF_GROUPS.filter(g => g.id === "force" || g.id === "halt").flatMap(g =>
  g.tests.filter(t => !LEGACY[t.id] && t.variants.some(v => v.key === "1rm")).map(t => ({
    id: `1rm:${t.id}`, label: `% 1RM ${t.name}`, short: `1RM ${t.name}`,
    group: g.id === "halt" ? "Haltérophilie" : "Force", perf: t.id, unit: "kg", added: t.sub === "Charge ajoutée",
  })));

export const LOAD_REFS = [NONE, ...TESTS, ...PERF_REFS, ...CARDIO];
export const LOAD_REF_GROUPS = ["Force", "Haltérophilie", "Cardio"].map(g => ({ label: g, refs: LOAD_REFS.filter(r => r.group === g) }));
export const loadRefOf = id => LOAD_REFS.find(r => r.id === (id || "none")) || NONE;

const num = v => parseFloat(String(v ?? "").replace(",", "."));

// Valeur de référence de l'athlète pour ce ref, ou null si non renseignée
export function refBase(ref, client) {
  if (!ref || ref.id === "none" || !client) return null;
  const fromTests = ref.testKey ? num(client.tests?.[ref.testKey]) : NaN;
  if (fromTests > 0) return fromTests;
  const real = ref.perf ? bestOf(client.perfLog || [], ref.perf, "1rm")?.value : null;
  return real > 0 ? real : null;
}

// Charge calculée : { value, unit, pct, label, added } ou null (pas de %, ou 1RM non renseigné)
export function computeTarget(pe, client) {
  const ref = loadRefOf(pe?.loadRef);
  if (ref.id === "none") return null;
  const pct = num(pe.targetLoad);
  const base = refBase(ref, client);
  if (!(pct > 0) || !base) return null;
  let value;
  if (ref.added) {
    // Tractions / dips lestés : le % porte sur (poids de corps + lest) ; on affiche le lest à ajouter
    const bw = bodyweight(client.perfLog || []);
    value = bw ? Math.max(0, pct / 100 * (bw + base) - bw) : pct / 100 * base;
  } else value = pct / 100 * base;
  value = ref.unit === "kg" ? Math.round(value * 2) / 2 : Math.round(value * 10) / 10;
  return { value, unit: ref.unit, pct, label: ref.short, added: !!ref.added };
}

// Texte d'objectif : « 84 kg (70 % 1RM Squat) », « +12,5 kg de lest (80 % 1RM Traction lestée) » ou « 70 % 1RM Squat »
export function targetText(pe, client) {
  const ref = loadRefOf(pe?.loadRef);
  const raw = String(pe?.targetLoad ?? "").trim();
  if (ref.id === "none") return raw;
  const t = computeTarget(pe, client);
  const v = t && String(t.value).replace(".", ",");
  if (t) return t.added ? `+${v} kg de lest (${t.pct} % ${t.label})` : `${v} ${t.unit} (${t.pct} % ${t.label})`;
  return raw ? `${raw} % ${ref.short}` : "";
}
