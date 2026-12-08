// ─── FULL BODY 3 MOIS (TAHAR) — CYCLE 2 — 4 SEMAINES, 2 SÉANCES/SEM ───────────
// Suite du cycle 1 créé par le coach dans l'app (Séance A en salle, Séance B en circuits au gilet).
// Mêmes objectifs, intensité un peu plus haute, exercices variés :
// - Séance A : charges en hausse et reps en baisse (12 → 8), tractions lestées, ajout d'une charnière
//   de hanche (RDL haltères) absente du cycle 1, rowing haltère et bras variés.
// - Séance B : circuits plus denses (AMRAP façon Cindy au gilet, dips + fentes + gainage, échelle).
// Charges indicatives en kg à partir de celles du cycle 1 (squat 50 kg, couché 45 kg, tractions +10 kg).
// Ajouté à la base du coach au premier chargement (sans _v : ses modifications ne sont jamais écrasées).

const ex=(exId,sets,reps,rest,targetLoad="",note="")=>({exId,sets,reps,rest,targetLoad,loadRef:"none",note});
const ss=e=>({...e,linkNext:true,rest:""}); // superset : enchaîné sans repos avec l'exercice suivant
const txt=(title,minutes,text)=>({kind:"text",title,minutes,text});

// sq / bp = [séries, reps, kg] · pu = tractions lestées [séries, reps, kg ajoutés]
const WEEKS=[
  {sq:[4,"12","55"],  bp:[4,"12","50"],  pu:[4,"8","5"],    acc:"12", arms:[3,"12"], amrap:10, rounds:4, ladder:10},
  {sq:[4,"10","60"],  bp:[4,"10","52.5"],pu:[4,"6","10"],   acc:"10", arms:[3,"12"], amrap:12, rounds:4, ladder:10},
  {sq:[5,"8","65"],   bp:[5,"8","55"],   pu:[5,"5","12.5"], acc:"10", arms:[3,"10"], amrap:14, rounds:5, ladder:12},
  {sq:[4,"8","67.5"], bp:[4,"8","57.5"], pu:[4,"6","10"],   acc:"8",  arms:[2,"25"], amrap:15, rounds:5, ladder:12},
];

const ladderText=top=>{const up=[];for(let r=2;r<=top;r+=2)up.push(r);return [...up,...up.slice(0,-1).reverse()].join(" - ");};

const week=(w,i)=>{
  const n=i+1;
  const s3=n>=3;
  const seanceA={label:"Séance A — Force & hypertrophie",exercises:[
    ex(1,w.sq[0],w.sq[1],"150s",w.sq[2],`Back squat — charge indicative, ajuste pour garder 2 reps en réserve. Gainage avant chaque descente, profondeur constante.${n===1?" Cycle 1 : 4×12 à 50 kg.":""}`),
    ss(ex(2,w.bp[0],w.bp[1],"",w.bp[2],"Développé couché — omoplates serrées, toucher la poitrine. 2 reps en réserve.")),
    ex(3,w.pu[0],w.pu[1],"120s",w.pu[2],`Tractions lestées — charge AJOUTÉE (ceinture ou gilet). Amplitude complète, menton au-dessus de la barre.${n===4?" Semaine plus légère avant le cycle suivant.":""}`),
    ex(166,3,w.acc,"90s","","RDL haltères — dos plat, hanches en arrière jusqu'à l'étirement des ischios, remontée en serrant les fessiers. Nouveau : la chaîne postérieure manquait au cycle 1."),
    ex(33,4,`${w.acc}/bras`,"90s","","Rowing haltère unilatéral — dos plat, tirer le coude vers la hanche, pause 1 s en haut. Remplace le tirage horizontal poulie."),
    ss(ex(49,w.arms[0],w.arms[1],"","",n===4?"Série longue, charge légère, pompe musculaire.":"Curl marteau — coudes fixes, sans élan.")),
    ex(7,w.arms[0],w.arms[1],"60s","",n===4?"Série longue, charge légère.":"Triceps poulie barre — coudes collés, extension complète."),
  ]};

  const seanceB={label:"Séance B — Circuits au gilet",exercises:[
    txt("AMRAP au gilet",w.amrap,
      `AMRAP ${w.amrap} min (autant de tours que possible), avec le gilet :\n- 5 tractions\n- 10 pompes\n- 15 squats\n\nNote ton nombre de tours dans tes Performances (benchmark « Cindy ») pour suivre la progression.${n===1?"\nCycle 1 : 5 tours de 4 / 6 / 8. Ici on augmente le volume et la densité.":""}`),
    txt("Circuit push & jambes",w.rounds*3+2,
      `${w.rounds} tours, 2 min de repos entre les tours :\n- Max dips unbroken${s3?" (avec le gilet si tu dépasses 15)":""}\n- 20 fentes marchées avec le gilet\n- ${s3?"40":"30"} s hollow hold\n\nGarde 1–2 dips en réserve sur les premiers tours pour tenir le volume.`),
    txt("Échelle push / pull",w.ladder===12?12:9,
      `${ladderText(w.ladder)}\n\n- Pike push-ups (hanches hautes, tête vers l'avant des mains)\n- Australian pull-ups (inverted rows)\n\nÀ chaque palier : les reps de pike push-ups puis les mêmes reps d'australian pull-ups. Repos libre, mais le moins possible.`),
  ]};

  return {label:`Semaine ${n} — Cycle 2 · squat ${w.sq[0]}×${w.sq[1]} à ${w.sq[2].replace(".",",")} kg`,days:[seanceA,seanceB]};
};

export const FULLBODY_TAHAR_C2_PROG={
  id:"fullbody_tahar_c2",
  name:"Full body 3 mois (Tahar) — Cycle 2",
  category:"Full Body",
  level:"Avancé",
  weeks:WEEKS.map(week),
};
