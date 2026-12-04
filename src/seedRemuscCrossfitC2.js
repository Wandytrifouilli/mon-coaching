// ─── REMUSCULATION & RETOUR CROSSFIT — CYCLE 2 — 8 SEMAINES, 4 SÉANCES/SEM ─────
// Suite du cycle 1 (src/seedRemuscCrossfit.js), mêmes objectifs : remusculation, gros focus bas du
// corps, du haut du corps à chaque séance, préparation aux mouvements CrossFit (HSPU, tractions)
// et à l'haltérophilie à venir (tirages de clean, sans mouvements olympiques complets).
// Intensité un peu plus haute, moins de tempo, exercices variés.
// Bloc 1 (S1–S4) : volume, 70 → 77,5 %. Bloc 2 (S5–S7) : intensification, 80 → 82,5 % puis 3RM
// à RPE 8 en S7 pour recalibrer les 1RM. S8 : deload.
// Ajouté à la base du coach au premier chargement (sans _v : ses modifications ne sont jamais écrasées).

const ex=(exId,sets,reps,rest,targetLoad="",note="",loadRef="none")=>({exId,sets,reps,rest,targetLoad,loadRef,note});
const ss=e=>({...e,linkNext:true,rest:""}); // superset : enchaîné sans repos avec l'exercice suivant

// m = squat / couché [séries, reps, %] · alt = % RDL et développé militaire · fs = front squat (% 1RM squat)
const WEEKS=[
  {b:1,m:[4,"8","70"],  alt:"67.5",fs:"60",  rest:"2min30",rir:"RIR 3"},
  {b:1,m:[4,"8","72.5"],alt:"70",  fs:"62.5",rest:"2min30",rir:"RIR 2–3"},
  {b:1,m:[4,"7","75"],  alt:"72.5",fs:"65",  rest:"2min30",rir:"RIR 2–3"},
  {b:1,m:[4,"6","77.5"],alt:"72.5",fs:"65",  rest:"2min30",rir:"RIR 2"},
  {b:2,m:[5,"5","80"],  alt:"75",  fs:"67.5",rest:"3min",  rir:"RIR 2"},
  {b:2,m:[5,"4","82.5"],alt:"77.5",fs:"70",  rest:"3min",  rir:"RIR 1–2"},
  {b:2,m:[3,"4","80"],  alt:"77.5",fs:"70",  rest:"3min",  rir:"RIR 2", test:true},
  {b:0,m:[3,"5","60"],  alt:"55",  fs:"50",  rest:"2min",  rir:"charge facile, focus technique"},
];

const week=(w,i)=>{
  const n=i+1, dl=w.b===0, b2=w.b===2;
  const S=x=>dl?Math.max(2,Math.round(x/2)):x;                       // deload : séries ÷ 2
  const tempo=w.b===1&&n<=2?"Descente contrôlée en 2 s, remontée dynamique. ":"Descente contrôlée, remontée explosive. ";
  const acc=dl?"Léger, focus technique. ":b2?"Lourd, 1–2 reps en réserve. ":"2 reps en réserve, double progression (reps puis charge). ";

  // Mouvement principal ; en S7, 3RM à RPE 8 puis séries de travail
  const main=(exId,loadRef,cue)=>[
    ...(w.test?[ex(exId,1,"3","3min","87.5",`3RM à RPE 8 : monte par paliers jusqu'à 3 reps lourdes mais propres (≈ 85–88 %). Note-le dans tes Performances : il sert à recalibrer ton 1RM. ${cue}`,loadRef)]:[]),
    ex(exId,w.m[0],w.m[1],w.rest,w.m[2],`${w.test?"Séries de travail après le 3RM. ":""}${tempo}${cue} ${w.rir}.`,loadRef),
  ];

  const pull=dl?["4","Tractions strictes faciles, amplitude complète."]
    :b2?["3–5","Tractions strictes. Si 5 reps propres : lest léger (2,5–5 kg)."]
    :["4–6","Tractions strictes ; assistance légère seulement pour finir la série. 2 négatifs de 5 s à la fin de la dernière série."];
  const hspu=dl?["6","Pike push-ups pieds au sol, technique."]
    :b2?["5","Pieds sur box haute, corps presque vertical. Puis 2 négatifs de HSPU contre le mur (descente 4–5 s, tête sur abmat)."]
    :["6–8","Pieds sur box ~50–60 cm, tête devant les mains. Gainage serré."];

  const label=dl?"S8 — Deload · volume −50 %, technique, sans finisher"
    :`S${n} — Bloc ${w.b} · ${b2?"Intensification":"Volume"} · ${w.m[0]}×${w.m[1]} à ${w.m[2].replace(".",",")} % · ${w.rir}${w.test?" · 3RM RPE 8":""}`;

  const lundi={label:"Lundi — Squat, pectoraux & tractions",exercises:[
    ...main(1,"1rm_squat","Back squat — gainage complet avant chaque descente, profondeur constante."),
    ...main(2,"1rm_bench","Développé couché — omoplates serrées, pieds ancrés, toucher la poitrine à chaque rep."),
    ex(3,S(4),pull[0],"2min","",pull[1]),
    ex(17,S(3),b2?"6/jambe":"8/jambe","90s","",`${acc}Step up haltères sur box à hauteur de genou : pousser sur le talon, ne pas s'aider de la jambe arrière.`),
    ss(ex(11,S(3),b2?"10":"12","","",`${acc}Leg press — amplitude complète, bassin collé au dossier.`)),
    ex(40,S(3),"15","75s","","Élévations latérales sans élan, jusqu'à l'horizontale."),
  ]};

  const mardi={label:"Mardi — Dos, bras & gainage",exercises:[
    ex(111,S(2),"15","45s","","Activation : band pull apart, omoplates serrées 1 s."),
    ex(10,S(4),b2?"6":"8","2min","",`${acc}Rowing barre — buste à 45°, dos verrouillé, tirer vers le nombril.`),
    ex(32,S(4),"10","75s","",`${acc}Tirage vertical — poitrine haute, coudes vers les hanches.`),
    ex(33,S(3),"10/bras","75s","",`${acc}Rowing haltère — dos plat, tirer le coude vers la hanche, pause 1 s en haut.`),
    ss(ex(52,S(3),"10","","",`${acc}Curl barre EZ — coudes fixes, pas d'élan.`)),
    ex(55,S(3),"10–12","75s","",`${acc}Skull crusher — coudes fixes, barre vers le front.`),
    ss(ex(175,S(3),dl?"10":b2?"20":"15","","","Hollow rocks : bas du dos plaqué, bras et jambes tendus. Base des mouvements de gym CrossFit.")),
    ex(176,S(3),dl?"10":b2?"20":"15","60s","","Arch rocks : fessiers et dorsaux serrés, regard vers le sol."),
  ]};

  const jeudi={label:"Jeudi — Chaîne postérieure & pectoraux",exercises:[
    ex(15,w.m[0]===5?4:S(4),dl?"6":b2?"5":"8","2min30",`${w.alt}% 1RM`,`${tempo}RDL — % de ton 1RM actuel de RDL. Dos plat, hanches en arrière jusqu'à l'étirement des ischios. ${w.rir}.`),
    ex(146,S(4),"4","2min","",`Clean deadlift — préparation à l'haltérophilie : départ épaules au-dessus de la barre, dos plat, barre collée aux jambes, montée lente jusqu'à mi-cuisse. Charge modérée (≈ ${dl?"50":b2?"75":"65"} % du 1RM de soulevé de terre).`),
    ex(172,S(3),b2?"6/jambe":"8/jambe","90s","",`${acc}Fentes arrière barre sur le dos — buste droit, genou arrière proche du sol.`),
    ex(26,S(4),b2?"8":"10","90s","",`${acc}Développé incliné haltères — omoplates serrées, descente jusqu'à l'étirement des pecs.`),
    ex(54,S(3),dl?"6":b2?"6–8":"8–10","90s","",dl?"Dips faciles, assistance si besoin.":"Dips sans assistance, épaules basses, descente à 90°. Si 10 reps faciles : lest léger. Prépare les HSPU."),
    ss(ex(13,S(3),"12","","",`${acc}Leg curl — hanches plaquées, descente contrôlée.`)),
    ex(37,S(3),"15","75s","","Face pull — coudes hauts, rotation externe en fin de mouvement."),
  ]};

  const samedi={label:"Samedi — Épaules, tractions & prépa CrossFit",exercises:[
    ex(5,w.m[0]===5?4:S(4),dl?"6":b2?"5":"6–8","2min30",`${w.alt}% 1RM`,`Développé militaire barre strict — % de ton 1RM de développé militaire, fessiers et abdos serrés, pas de cambrure. ${w.rir}.`),
    ex(118,S(3),b2?"5":"6","2min",w.fs,`Front squat — % calculé sur ton 1RM de back squat. Coudes hauts, buste droit. ${acc}`,"1rm_squat"),
    ex(161,S(3),"8/bras","90s","",`${acc}Push press un haltère — impulsion des jambes, verrouillage complet, gainage anti-rotation.`),
    ex(3,S(3),dl?"4":"max −2","90s","","Tractions strictes : arrête 2 reps avant l'échec. Note ton total pour suivre la progression."),
    ex(132,S(3),hspu[0],"90s","",hspu[1]),
    ss(ex(42,S(3),"15","","",`${acc}Oiseau haltères — bras presque tendus, omoplates serrées.`)),
    ex(174,S(3),dl?"8":"10–12","60s","","Pompes diamant — coudes près du corps, poitrine jusqu'aux mains."),
    ...(dl?[]:[{kind:"text",title:"Finisher — EMOM",minutes:b2?15:12,
      text:`EMOM ${b2?15:12} min — une tâche au début de chaque minute, en tournant sur 3 :\n- Minute 1 : ${b2?"14":"12"} calories vélo\n- Minute 2 : ${b2?"10":"8"} thrusters haltères (charge légère)\n- Minute 3 : ${b2?"8 toes-to-bar":"8 relevés de jambes à la barre"}\n\nLe reste de la minute sert de récupération. Rythme soutenu mais propre : on construit la densité de travail sans faire un WOD épuisant.`}]),
  ]};

  return {label,days:[lundi,mardi,jeudi,samedi]};
};

export const REMUSC_CF_C2_PROG={
  id:"remusc_crossfit_c2_8s",
  name:"Remusculation & retour CrossFit — Cycle 2 (8 sem.)",
  category:"Hypertrophie",
  level:"Intermédiaire",
  weeks:WEEKS.map(week),
};
