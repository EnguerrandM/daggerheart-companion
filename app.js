// ============================================================
// Duality Companion — logique de l'app
// (dépôt GitHub encore nommé daggerheart-companion ; les clés localStorage
// gardent le préfixe "dhc-" exprès : les renommer perdrait les sauvegardes)
// ============================================================

// --- 0. LES TEXTES DE L'INTERFACE ---------------------------
// Tous les textes affichés à l'écran sont regroupés ICI
// (= une String Table d'Unreal). Le code écrit TEXTES.retour
// au lieu de "← Liste" en dur. Pour ajouter l'anglais plus tard, il
// suffira d'avoir un deuxième objet comme celui-ci.
//
// Les textes "à trous" (un nom, un nombre à insérer) sont des petites
// FONCTIONS : (nom) => `Delete ${nom}?` (= un Format Text avec {Nom}).
//
// ⚠️ Les clés internes
// (pv, espoir, caracs, data-action...) restent telles quelles : ce sont
// des identifiants, jamais montrés au joueur. Les changer casserait
// les sauvegardes pour rien.
const TEXTES = {
  // Caracs et ressources
  // ⚠️ Traductions maison : si une édition française officielle existe,
  // ses termes peuvent différer (à vérifier un jour).
  agility: "Agilité",
  strength: "Force",
  finesse: "Finesse",
  instinct: "Instinct",
  presence: "Présence",
  knowledge: "Savoir",
  hp: "PV",
  stress: "Stress",
  hope: "Espoir",
  max: (label) => `${label} max`,

  // Écran liste
  titreListe: (n) => `Personnages (${n})`,
  nouveauPerso: "+ Nouveau personnage",
  exporter: "⬇ Tout sauvegarder",
  importer: "⬆ Importer",

  // Fiche
  retour: "← Liste",
  termine: "✓ Terminé",
  niveauLong: (n) => `Niveau ${n}`,
  caracteristiques: "Caractéristiques",
  ressources: "Ressources",
  dupliquer: "Dupliquer ce personnage",
  supprimer: "Supprimer ce personnage",

  // Champs d'édition
  nom: "Nom",
  ascendance: "Ascendance",
  communaute: "Communauté",
  classe: "Classe",
  sousClasse: "Sous-classe",
  niveau: "Niveau",

  // Valeurs par défaut
  sansNom: "Sans nom",
  suffixeCopie: " (copie)",

  // Messages (alert / confirm)
  confirmerSuppression: (nom) => `Supprimer ${nom} ? C'est définitif.`,
  // Envoyer / recevoir UN perso (V0.8)
  envoyerPerso: "📤 Envoyer ce perso",
  confirmerAjoutPerso: (nom, date) => `Ajouter « ${nom} » ?\nFichier du ${date}.\nTes autres persos ne changent pas.`,
  confirmerMajPerso: (ancien, nom, date) =>
    `Tu as déjà ce perso (« ${ancien} »).\nLe REMPLACER par « ${nom} », version du ${date} ?\nTes autres persos ne changent pas.`,

  // Repos (V0.10)
  boutonRepos: "🌙 Repos",
  titreRepos: (nom) => `Repos de ${nom}`,
  reposCourt: "Repos court",
  reposLong: "Repos long",
  aideTypeRepos: "Court : environ une heure. Long : une nuit au campement. Après trois repos courts d'affilée, le suivant doit être long.",
  aideReposCourt: "Le MJ gagne 1d4 Peur. Les capacités « une fois par repos » reviennent.",
  aideReposLong: "Le MJ gagne 1d4 Peur, + 1 par perso. Les capacités « par repos » et « par repos long » reviennent.",
  cartesRepos: "☰ Échanger des cartes avec le coffre (gratuit)",
  retourRepos: "← Repos",
  actionsTitre: (n, max) => `Actions (${n} / ${max})`,
  actionsRepos: {
    pv: "Soigner des blessures",
    stress: "Relâcher la pression",
    armure: "Réparer une armure",
    espoir: "Se préparer",
    projet: "Avancer un projet",
  },
  effetRepos: (type, court, tier) => ({
    pv: court ? `1d4 + ${tier} PV, pour toi ou un allié` : "tous les PV, pour toi ou un allié",
    stress: court ? `1d4 + ${tier} Stress en moins` : "tout le Stress en moins",
    armure: court ? `1d4 + ${tier} emplacements d'armure, pour toi ou un allié` : "toute l'armure, pour toi ou un allié",
    espoir: "+1 Espoir, ou +2 chacun si vous êtes plusieurs à le choisir",
    projet: "avec l'accord du MJ, rien à noter ici",
  })[type],
  resultatD4: "Résultat du d4 :",
  lancerD4: "🎲 Lancer",
  surMoi: "Sur moi",
  surAllie: "Sur un allié",
  prepSeul: "Seul (+1)",
  prepGroupe: "À plusieurs (+2)",
  pourAllie: (type, n) => (type === "pv"
    ? `Ton allié récupère ${n === Infinity ? "tous ses PV" : n + " PV"}.`
    : `Ton allié répare ${n === Infinity ? "toute son armure" : n + " emplacement(s) d'armure"}.`) + " À reporter sur sa fiche.",
  actionEnPlus: "+ Une action de plus (si une capacité le permet)",
  apresRepos: "Après le repos",
  armureMarquee: "Armure cochée",
  validerRepos: "✓ Terminer le repos",
  reposSansAction: "Choisis au moins une action.",
  reposSansDe: "Il manque le résultat d'un d4.",

  // Table et ressources (V0.9)
  nomTableDefaut: "Ma table",
  titreTable: (nom, n) => `${nom} (${n})`,
  tableVide: "Aucun perso à la table. Touche « Gérer la table » pour en ajouter.",
  autresPersos: (n) => `Autres persos (${n})`,
  gererTable: "Gérer la table",
  titreGestionTable: "La table",
  nomTable: "Nom de la table",
  aTable: (n) => `À la table (${n})`,
  horsTable: (n) => `Pas à la table (${n})`,
  aideTable: "Retirer un perso de la table ne le supprime pas.",
  personne: "Personne.",
  ajouterTable: "+ Ajouter",
  retirerTable: "Retirer",
  envoyerTable: "📤 Envoyer la table",
  aideEnvoyerTable: "Tous les persos de la table, avec les listes dont ils ont besoin.",
  tableSansPerso: "Ajoute d'abord au moins un perso à la table.",
  envoyerListes: "📤 Envoyer toutes les listes",
  aideEnvoyerListes: "Classes, domaines, cartes… sans aucun perso.",
  confirmerTable: (nom, date, nouveaux, remplaces, ancienne) =>
    `Recevoir la table « ${nom} » ?\nFichier du ${date}.\n`
    + (nouveaux.length ? `\nAjoutés : ${nouveaux.join(", ")}` : "")
    + (remplaces.length ? `\nREMPLACÉS par le fichier : ${remplaces.join(", ")}` : "")
    + (ancienne ? `\n\nElle prend la place de ta table « ${ancienne} » (ses persos restent sur ce téléphone).` : ""),
  confirmerListes: (date, nouvelles, differentes) =>
    `Recevoir ces listes ?\nFichier du ${date}.\n${nouvelles} nouvelle(s) entrée(s), ${differentes} différente(s) des tiennes.\nRien n'est retiré.`,
  listesAJour: "Tes listes sont déjà à jour.",
  confirmerMajListes: (n, noms) =>
    `${n} entrée(s) de ☰ Listes sont différentes dans ce fichier : ${noms}.\n\n` +
    "OK = prendre celles du fichier (conseillé aux joueurs)\nAnnuler = garder les tiennes (conseillé au MJ)",
  dateInconnue: "date inconnue",
  jsonIllisible: "Ce fichier n'est pas un JSON lisible.",
  pasUneSauvegarde: "Ce fichier ne ressemble pas à une sauvegarde Duality Companion (ou vient d'une version plus récente).",
  confirmerImport: (nb, nbActuels) =>
    `Importer ${nb} personnage(s) ?\n` +
    `Ça REMPLACE les ${nbActuels} personnage(s) actuels et tes listes.`,

  // Écran des listes (classes, ascendances, communautés)
  boutonListes: "☰ Listes",
  titreListes: "Listes",
  listeClasses: "Classes",
  listeAscendances: "Ascendances",
  listeCommunautes: "Communautés",
  listeVide: "Vide pour l'instant.",
  nomFr: "Nom",
  nomEn: "Nom anglais (facultatif)",
  ajouterEntree: "+ Ajouter",
  nomManquant: "Indique d'abord un nom.",
  doublon: (nom) => `« ${nom} » est déjà dans cette liste.`,
  confirmerRetrait: (nom) => `Retirer ${nom} de la liste ?`,
  titreEditionEntree: (nom) => `Modifier : ${nom}`,
  titreNouvelleSousClasse: (classe) => `Nouvelle sous-classe de ${classe}`,
  sousClasseDe: (classe) => `Sous-classe de ${classe}`,
  ajouterSousClasse: "+ Sous-classe",
  confirmerRetraitClasse: (nom, n) => `Retirer ${nom} de la liste ?` + (n > 0 ? ` Ses ${n} sous-classe(s) seront retirées aussi.` : ""),
  choisirClasseDabord: "Choisis d'abord une classe.",
  aucuneSousClasse: "Aucune sous-classe pour cette classe : ajoute-en dans ☰ Listes.",
  horsListe: (v) => `${v} (hors liste)`,
  capacites: "Capacités",
  capaciteN: (n) => `Capacité ${n}`,
  nomCapacite: "Nom",
  texteCapacite: "Texte",
  ajouterCapacite: "+ Capacité",
  nbCapacites: (n) => `${n} cap.`,
  capaciteSansNom: "Une capacité a un texte mais pas de nom.",
  confirmerRetraitCapacite: (nom) => `Retirer la capacité ${nom || "sans nom"} ?`,
  confirmerAbandon: "Abandonner les modifications non enregistrées ?",
  ongletFiche: "Fiche",
  listeDomaines: "Domaines",
  couleur: "Couleur",
  domaineN: (n) => `Domaine ${n}`,
  aucunDomaine: "— Aucun —",
  aideDomaines: "Les capacités de la classe (et de ses sous-classes) prennent les couleurs de ses 2 domaines.",

  // Cartes de domaine (V0.5)
  ajouterCarte: "+ Carte",
  titreNouvelleCarte: (domaine) => `Nouvelle carte : ${domaine}`,
  carteDe: (domaine) => `Carte du domaine ${domaine}`,
  niveauCarte: "Niveau",
  typeCarte: "Type",
  rappel: "Coût de rappel (Stress)",
  texteCarte: "Texte",
  niv: (n) => `Niv. ${n}`,
  confirmerRetraitDomaine: (nom, n) => `Retirer ${nom} de la liste ?` + (n > 0 ? ` Ses ${n} carte(s) seront retirées aussi.` : ""),

  // Choix des cartes à la création (V0.5, étape 2)
  cartesDomaine: (n, max) => `Cartes de domaine (${n} / ${max})`,
  cartesManquantes: (n, max) => `cartes de domaine (${n} / ${max})`,
  aideCartes: (max) => `Touche une carte pour la choisir (${max} au total), touche-la encore pour la rendre.`,
  classeSansDomaine: "Cette classe n'a pas de domaine : ajoute-les dans ☰ Listes (✎ sur la classe).",
  pasAssezDeCartes: (n, max) => `Il faut au moins ${max} cartes de niveau 1 dans les domaines de cette classe (il y en a ${n}) : ajoute-en dans ☰ Listes, sous le domaine.`,
  rappelCourt: (n) => `Rappel ${n}`,

  compteurCapacite: (i, n) => `Carte ${i} / ${n}`,
  // Expériences et Compétence (V0.6). "Compétence" = Proficiency (terme du
  // kit de démarrage français) : le nombre de dés de dégâts d'une arme.
  experiences: "Expériences",
  experienceN: (n) => `Expérience ${n}`,
  exempleExperience: "ex. Ancien contrebandier",
  aideExperiences: "Un bout du vécu du perso, avec un bonus. En jeu : dépenser 1 Espoir pour l'ajouter à un jet.",
  aucuneExperience: "Aucune expérience : ajoute-les en correction MJ.",
  ajouterExperience: "+ Expérience",
  bonus: "Bonus",
  competence: "Compétence",
  competenceValeur: (n) => `${n} dé${n > 1 ? "s" : ""} de dégâts`,
  aideNiveauCreation: "Au-dessus du niveau 1 : crée plutôt le perso niveau 1, puis fais-le monter.",

  // Rangs de sous-classe (V0.7) — ⚠️ traductions maison
  rang: "Rang",
  rangsSousClasse: ["Base", "Spécialisation", "Maîtrise"],
  rangSousClasse: "Rang de sous-classe",
  aideRangs: "Un perso ne voit que les capacités des rangs qu'il a atteints : Base à la création, puis Spécialisation et Maîtrise en montant de niveau.",

  // Coffre (V0.7) — ⚠️ traduction maison de "vault"
  resumeCartes: (n, max, coffre) => `☰ Cartes : ${n} / ${max} actives` + (coffre > 0 ? ` · ${coffre} au coffre` : ""),
  titreGestionCartes: "Cartes de domaine",
  retourFiche: "← Fiche",
  cartesActives: (n, max) => `Actives (${n} / ${max})`,
  cartesCoffre: (n) => `Au coffre (${n})`,
  aideCoffre: "Une carte au coffre ne compte pas en jeu. La ranger est gratuit. La rappeler est gratuit au début d'un repos ou juste après une montée de niveau ; sinon, il faut marquer du Stress.",
  coffrePlein: (max) => `Déjà ${max} cartes actives : range-en une pour pouvoir en rappeler une autre.`,
  versCoffre: "Ranger",
  rappelGratuit: "Rappeler (gratuit)",
  rappelStress: (n) => `Rappeler (${n} Stress)`,
  pasAssezDeStress: "Pas assez de Stress libre pour payer ce rappel.",

  // Montée de niveau (V0.7)
  monter: (n) => `⬆ Monter au niveau ${n}`,
  titreMontee: (nom, n) => `${nom} → niveau ${n}`,
  gainsPalier: "Gains de palier",
  gainCompetence: (a, b) => `Compétence : ${a} → ${b}`,
  gainMarques: "Les caracs déjà augmentées peuvent l'être à nouveau.",
  nouvelleExperience: "Nouvelle expérience (+2)",
  nouvelleSansNom: "(nouvelle expérience)",
  ameliorations: (n, max) => `Améliorations (${n} / ${max})`,
  aideAmeliorations: "Deux choix, dans ce palier ou un palier précédent. Chaque case ne sert qu'une fois.",
  palierN: (n, min, max) => `Palier ${n} (niveaux ${min} à ${max})`,
  amCaracs: "+1 à deux caractéristiques",
  amPv: "+1 emplacement de PV",
  amStress: "+1 emplacement de Stress",
  amExperiences: "+1 à deux expériences",
  amCarte: (max) => `Une carte de domaine en plus (niveau ${max} max)`,
  amEvasion: "+1 en Évasion",
  amSousClasse: "Rang de sous-classe suivant",
  amCompetence: "+1 en Compétence (prend les 2 choix)",
  raisonCases: "plus de case libre",
  raisonCaracs: "caracs déjà augmentées à ce palier",
  raisonMax: "maximum atteint",
  raisonExperiences: "il faut au moins 2 expériences",
  raisonCartes: "aucune carte disponible dans ☰ Listes",
  raisonEvasion: "Évasion pas encore saisie",
  raisonDeuxChoix: "demande 2 choix libres",
  tesChoix: "Tes choix",
  choisirDeux: (n) => `Choisis-en deux (${n} / 2)`,
  carteAChoisir: "Quelle carte ?",
  seuilsMontee: "Seuils de dégâts",
  seuilsPasSaisis: "Pas encore saisis : rien ne change. À remplir en correction MJ.",
  seuilsAide: "+1 à chaque niveau. Si tu changes d'armure, ressaisis-les en correction MJ (armure + niveau).",
  nouvelleCarte: (n) => `Nouvelle carte de domaine (niveau ${n} max)`,
  plusTard: "Plus tard (à ajouter en correction MJ)",
  echange: "Échanger une carte (facultatif)",
  aideEchange: "Rendre une carte pour en prendre une autre, de niveau égal ou inférieur.",
  carteRendue: "Carte rendue",
  cartePrise: "Carte prise à la place",
  aucunEchange: "— Pas d'échange —",
  versLeCoffre: (max) => `Au-delà de ${max} cartes actives, les nouvelles vont au coffre. Tu pourras échanger juste après, avec le bouton « Cartes » de la fiche.`,
  validerMontee: (n) => `✓ Passer au niveau ${n}`,
  confirmerAbandonMontee: "Abandonner cette montée de niveau ? Les choix seront perdus.",
  manqueExperience: "le nom de la nouvelle expérience",
  manqueAmeliorations: (n, max) => `les améliorations (${n} / ${max})`,
  manqueDetail: (label) => `le détail de « ${label} »`,
  manqueCarte: "la nouvelle carte de domaine",
  manqueEchange: "la carte prise en échange",
  annulerMontee: (n) => `↶ Annuler le passage au niveau ${n}`,
  confirmerAnnulerMontee: (n) => `Revenir au niveau ${n} ? Caracs, max, défense, Compétence, expériences et cartes reprennent leurs valeurs d'avant la montée, y compris ce que tu as corrigé à la main depuis.`,
  monteeIllisible: "Impossible d'annuler : les valeurs d'avant la montée sont illisibles.",

  // Correction MJ : cartes de domaine
  titreCartes: "Cartes de domaine",
  aucuneCarte: "Aucune carte.",
  ajouterUneCarte: "Ajouter une carte",
  retirerCarte: (nom) => `Retirer la carte ${nom}`,
  precedente: "Carte précédente",
  suivante: "Carte suivante",
  aucuneCapacite: "Aucune capacité pour l'instant : ajoute-les dans ☰ Listes (✎ sur la classe, la sous-classe, l'ascendance ou la communauté).",
  enregistrer: "✓ Enregistrer",
  annuler: "✕ Annuler",

  // Menus déroulants de la fiche
  choisir: "— Choisir —",
  autre: "Autre…",
  saisieLibre: "Écris-le ici",
  listeVideAide: "Cette liste est vide : remplis-la dans ☰ Listes.",

  // Création / validation / correction MJ
  titreCreation: "Nouveau personnage",
  creer: "✓ Créer le personnage",
  reserve: "Valeurs à placer",
  toutPlace: "Tout est placé ✓",
  aideJetons: "Touche une valeur, puis une caractéristique. Touche une carac remplie pour reprendre sa valeur.",
  brouillon: "Brouillon",
  manque: (champs) => `Il manque : ${champs.join(", ")}.`,
  correctionMj: "✎ Correction MJ",
  annuler: "✕ Annuler",
  confirmerCorrection: "Modifier un personnage terminé ? (correction MJ : identité, caracs et max)",

  // Défense (V0.4) — tout est saisi à la main
  defense: "Défense",
  evasion: "Évasion",
  armure: "Armure (emplacements)",
  seuilMajeur: "Seuil majeur",
  seuilGrave: "Seuil grave",
  seuilsIncoherents: "seuil grave plus grand que le seuil majeur",
  seuils: "Seuils de dégâts",
  emplacementArmure: (i, n) => `Emplacement d'armure ${i} sur ${n}`,
  modifDe: (label) => `Modif. ${label}`,

  // Modificateurs temporaires (buff / debuff)
  modif: "Modif.",
  retirerModifs: "Retirer tous les modificateurs",

  // Écran "À propos"
  boutonAPropos: "ⓘ À propos",
  titreAPropos: "À propos",
  version: (v, build) => `Version ${v} · build ${build}`,
  presentation: "Application de fan, gratuite et sans publicité, pour gérer les fiches de personnages à la table. Compatible avec le jeu de rôle Daggerheart.",
  titreDonnees: "Tes données",
  donnees: "Tout reste sur cet appareil (aucun compte, aucun serveur). Vider les données du navigateur efface tes personnages et tes listes : fais régulièrement un ⬇ Tout sauvegarder pour garder une sauvegarde.",
  titreAvertissement: "Avertissement",
  nonAffiliation: "Projet non officiel. Il n'est ni affilié à, ni approuvé, ni sponsorisé par Darrington Press ou Critical Role. Daggerheart est une marque de Darrington Press, LLC.",
  titreCredits: "Crédits",
  credits: "Conçu par Enguy. Code écrit avec l'aide de Claude (une IA d'Anthropic).",
  codeSource: "Code source sur GitHub",
};

// --- 1. LA DONNÉE : une LISTE de personnages ----------------
// Un personnage = un "objet" (= Structure Blueprint).
// Plusieurs personnages = un "tableau" [ ... ] (= Array Blueprint) :
// une liste ordonnée, chaque élément a un index (0, 1, 2...).
//
// Persos par défaut, utilisés uniquement au tout premier lancement.
// ⚠️ Valeurs de départ (PV, stress, espoir) à vérifier dans les règles officielles.
// LICENCE : aucun nom tiré du SRD ici (classes, ascendances, communautés).
// Le dépôt est public : ces listes seront des données LOCALES saisies par le MJ.
const personnagesParDefaut = [
  {
    id: "perso-1",          // identifiant unique : sert à retrouver LE bon perso
    nom: "Lydia",
    ascendance: "",
    communaute: "",
    classe: "",
    sousClasse: "",
    cartes: [],
    niveau: 1,
    cree: true,
    caracs: versCaracs({ agility: 3, strength: -1, finesse: 1, instinct: 1, presence: 0, knowledge: 0 }),
    ressources: {
      pv:     { actuel: 6, max: 6 },
      stress: { actuel: 0, max: 6 },
      espoir: { actuel: 2, max: 6 },
    },
    defense: defenseVide(),   // oubli corrigé en V0.5 (voir RECAP)
    experiences: [],
    competence: 1,
    coffre: [],
    rangSousClasse: 1,
    montees: [],
  },
  {
    id: "perso-2",
    nom: "Brom",
    ascendance: "",
    communaute: "",
    classe: "",
    sousClasse: "",
    cartes: [],
    niveau: 1,
    cree: true,
    caracs: versCaracs({ agility: 0, strength: 2, finesse: -1, instinct: 1, presence: 1, knowledge: 0 }),
    ressources: {
      pv:     { actuel: 7, max: 7 },
      stress: { actuel: 0, max: 6 },
      espoir: { actuel: 2, max: 6 },
    },
    defense: defenseVide(),   // oubli corrigé en V0.5 (voir RECAP)
    experiences: [],
    competence: 1,
    coffre: [],
    rangSousClasse: 1,
    montees: [],
  },
];

// La liste des caracs, dans l'ordre d'affichage : [clé, label].
// Une seule liste → affichage, édition ET validation l'utilisent.
// ⚠️ Déclarées ICI, en haut : un `const` n'existe qu'à partir de sa ligne,
// et charger() (plus bas) s'exécute au démarrage et en a besoin.
const CARACS = [
  ["agility", TEXTES.agility],
  ["strength", TEXTES.strength],
  ["finesse", TEXTES.finesse],
  ["instinct", TEXTES.instinct],
  ["presence", TEXTES.presence],
  ["knowledge", TEXTES.knowledge],
];

// Valeurs à répartir sur les 6 caracs à la création (règle vérifiée dans le SRD).
const PRESET_CARACS = [2, 1, 1, 0, 0, -1];

const RESSOURCES = [
  ["pv", TEXTES.hp],
  ["stress", TEXTES.stress],
  ["espoir", TEXTES.hope],
];

// Les 3 listes de référence, dans l'ordre d'affichage : [clé, titre].
// Même principe que CARACS : une seule liste pilote l'écran de gestion
// (et, à l'étape 3c, les menus déroulants).
const LISTES = [
  ["domaines", TEXTES.listeDomaines],   // avant les classes : elles s'y réfèrent
  ["classes", TEXTES.listeClasses],
  ["ascendances", TEXTES.listeAscendances],
  ["communautes", TEXTES.listeCommunautes],
];

// Quel champ d'un perso se choisit dans quelle liste.
// Un objet par champ (plus lisible qu'un tableau quand il y a 5 infos) :
//   champ  = la propriété du perso         liste = la liste de référence
//   label  = le texte affiché              autre = "Autre…" (texte libre) permis ?
//   parent = (facultatif) champ dont dépend celui-ci : on ne propose que
//            les entrées dont e.classe === perso.classe.
// L'ORDRE de ce tableau = l'ordre d'affichage partout (liste des persos,
// fiche, formulaire). Choix d'Enguy : classe, sous-classe, ascendance, communauté.
const CHAMPS_LISTE = [
  { champ: "classe", liste: "classes", label: TEXTES.classe, autre: false },
  { champ: "sousClasse", liste: "sousClasses", label: TEXTES.sousClasse, autre: false, parent: "classe" },
  { champ: "ascendance", liste: "ascendances", label: TEXTES.ascendance, autre: true },
  { champ: "communaute", liste: "communautes", label: TEXTES.communaute, autre: true },
];

// Valeur spéciale de l'option "Other…" dans les menus. Elle ne peut pas
// entrer en collision avec un vrai id : versId() ne fabrique jamais de "_".
const VALEUR_AUTRE = "__autre__";

// --- 1b. LA SAUVEGARDE : localStorage ------------------------
// localStorage = un petit coffre dans le navigateur, propre à ce site,
// qui survit à la fermeture de l'app. Il ne stocke QUE du texte,
// rangé sous une clé (comme un Save Game avec un "Slot Name").
const CLE_SAUVEGARDE = "dhc-personnages";      // nouveau slot : toute la liste
const ANCIENNE_CLE = "dhc-personnage";         // ancien slot : un seul perso (version d'avant)

// VERSION DU FORMAT DES DONNÉES (pas de l'app !).
// À incrémenter à chaque fois que la FORME d'un perso change
// (ex. futur passage des caracs à { base, modif }), en ajoutant
// l'étape de conversion correspondante dans migrer().
//   v1 : { version, personnages }
//   v2 : + listes (classes, ascendances, communautés saisies par le MJ)
//   v3 : + cree sur chaque perso (false = brouillon en cours de création)
//   v4 : chaque carac devient { base, modif } (modificateur temporaire)
//   v5 : + liste sousClasses (chaque entrée a un champ classe = id de sa
//        classe) ; chaque perso reçoit sousClasse: ""
//   v6 : chaque entrée de liste reçoit capacites: [{ nom, texte }]
//   v7 : + liste domaines (entrées avec couleur "#rrggbb") ; chaque classe
//        reçoit domaines: [] (ids de ses 2 domaines)
//   v8 : chaque perso reçoit defense: { evasion, seuilMajeur, seuilGrave,
//        armure: { actuel, max } } (null = pas encore saisi)
//   v9 : + liste cartes (cartes de domaine : domaine, niveau, type, rappel,
//        texte) ; chaque perso reçoit cartes: [] (ids de ses cartes, étape 2)
//   v10 : chaque perso reçoit experiences: [{ nom, bonus }] et competence
//   v11 : montée de niveau. Chaque perso reçoit coffre: [] (ids des cartes
//        rangées), rangSousClasse: 1 et montees: [] (historique, voir plus bas) ;
//        chaque capacité de SOUS-CLASSE reçoit rang: 1, 2 ou 3
//   v12 : + table: { id, nom, persos } dans l'enveloppe (la table active ;
//        persos = les ids de ses persos). Les persos eux-mêmes ne changent pas.
const VERSION_DONNEES = 12;

// Version de l'APP (affichée dans "À propos"). À ne pas confondre avec
// VERSION_DONNEES, qui ne change que quand la forme des données change.
const VERSION_APP = "0.10-dev";

// Numéro de BUILD = le N de "app.js?v=N" dans index.html. On le LIT
// plutôt que de le recopier : une seule source de vérité, impossible
// d'oublier de le mettre à jour. document.currentScript = la balise
// <script> en train de s'exécuter ; new URL(...).searchParams lit le
// "?v=30" de son adresse. "?" si on ne trouve rien (filet).
const BUILD = (() => {
  try {
    return new URL(document.currentScript.src).searchParams.get("v") || "?";
  } catch (e) {
    return "?";
  }
})();

// Convertit des caracs "simples" { agility: 2, ... } en { agility: { base: 2, modif: 0 }, ... }.
// Sert aux persos par défaut, aux nouveaux persos ET à la migration 3 → 4.
// BASE et MODIF restent SÉPARÉS : on ne les fusionne jamais, sinon on ne
// pourrait plus retirer un debuff sans perdre la vraie valeur.
// Object.keys = la liste des clés d'un objet (agility, strength...).
// (Une "function" classique est utilisable même AVANT sa ligne dans le fichier,
// contrairement à un const : c'est pour ça que les persos par défaut, plus haut,
// peuvent l'appeler.)
function versCaracs(simples) {
  const resultat = {};
  Object.keys(simples).forEach((cle) => {
    resultat[cle] = { base: simples[cle], modif: 0 };
  });
  return resultat;
}

// LISTES DE RÉFÉRENCE, version vide. Chaque liste contiendra des entrées
// { id, en, fr } (= une ligne de Data Table : un Row Name fixe + un texte
// par langue). Elles sont VIDES dans le code : c'est le MJ qui les remplit
// (licence : pas de contenu du SRD dans le dépôt public).
const LISTES_VIDES = { classes: [], ascendances: [], communautes: [], sousClasses: [], domaines: [], cartes: [] };

// Cartes de domaine : les 3 types (vérifié SRD) [id, label], et les bornes.
// L'id est stocké, le label seulement affiché (comme CARACS).
const TYPES_CARTE = [
  ["capacite", "Capacité"],
  ["sort", "Sort"],
  ["grimoire", "Grimoire"],
];
const NIVEAU_CARTE = { min: 1, max: 10 };
// À la création : toujours 2 cartes de niveau 1 (choix d'Enguy : même si le
// perso commence plus haut ; le MJ ajoutera les autres en correction).
const CARTES_CREATION = { nombre: 2, niveau: 1 };
const RAPPEL_CARTE = { min: 0, max: 5 };   // le SRD ne dépasse pas 4 : on garde 1 de marge

// Listes "enfants" : chaque entrée pointe vers une entrée d'une autre liste.
//   sous-classe → sa classe (champ "classe")   carte → son domaine (champ "domaine")
// Une seule table pour l'écran d'entrée, au lieu de if partout.
const PARENTS = {
  sousClasses: { liste: "classes", champ: "classe" },
  cartes: { liste: "domaines", champ: "domaine" },
};

// Couleur par défaut d'un nouveau domaine (gris neutre).
const COULEUR_DEFAUT = "#8a8a8a";

// Une couleur "sûre" = exactement # + 6 chiffres hexadécimaux.
// ^ et $ = début et fin du texte : rien d'autre ne peut s'y glisser.
// Important : la couleur finit dans un attribut style="..." ; une valeur
// piégée (ex. dans un JSON importé) pourrait sinon y injecter du code.
const RE_COULEUR = /^#[0-9a-f]{6}$/i;
function couleurSure(c) {
  return typeof c === "string" && RE_COULEUR.test(c) ? c : COULEUR_DEFAUT;
}

// Fabrique l'enveloppe à écrire. Une seule fonction pour la sauvegarde
// ET l'export : impossible que les deux formats divergent.
// Comme un Save Game qui écrit son propre numéro de version.
function enveloppe() {
  return { version: VERSION_DONNEES, personnages: personnages, listes: listes, table: tableActive };
}

function sauvegarder() {
  localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify(enveloppe())); // objet → texte
}

// MIGRATION : prend des données dans n'importe quel ancien format
// et les amène au format actuel, ÉTAPE PAR ÉTAPE (0→1, puis 1→2...).
// Renvoie l'enveloppe au format actuel { version, personnages, listes },
// ou null si les données sont inexploitables.
// Servira aussi à l'import JSON : un vieux fichier exporté sera converti pareil.
// --- Expériences et Compétence (vérifié SRD) ---
// Création : 2 expériences à +2, Compétence 1. Les niveaux 2, 5 et 8 donnent
// +1 Compétence ; maximum 6 (les 6 cases de la fiche officielle).
// ⚠️ Des "function" et pas des const : les persos par défaut (plus haut) et
// charger() en ont besoin avant cette ligne.
function experiencesDepart() {
  return [{ nom: "", bonus: 2 }, { nom: "", bonus: 2 }];
}
// La table active : UNE seule (choix d'Enguy). Elle ne contient que des IDS :
// retirer un perso de la table ne touche pas au perso.
function tableNeuve() {
  return { id: "table-" + Date.now(), nom: TEXTES.nomTableDefaut, persos: [] };
}
function tableValide(t) {
  return typeof t === "object" && t !== null
    && typeof t.id === "string" && typeof t.nom === "string"
    && Array.isArray(t.persos) && t.persos.every((id) => typeof id === "string");
}

function competenceAuNiveau(n) {
  // .filter(...).length = compter combien de paliers sont atteints.
  return 1 + [2, 5, 8].filter((palier) => n >= palier).length;
}

function migrer(donnees) {
  // Format 0 (avant cette version) : un tableau nu, sans enveloppe.
  if (Array.isArray(donnees)) {
    donnees = { version: 0, personnages: donnees };
  }

  // Garde-fou : est-ce que ça ressemble à notre enveloppe ?
  if (typeof donnees !== "object" || donnees === null || !Array.isArray(donnees.personnages)) {
    return null;
  }

  // L'escalier des migrations. Chaque marche convertit d'UNE version.
  // Une sauvegarde v0 passe par toutes les marches ; une v1 n'en passe aucune.
  if (donnees.version === 0) {
    // 0 → 1 : seule l'enveloppe change, les persos gardent leur forme.
    donnees.version = 1;
  }
  if (donnees.version === 1) {
    // 1 → 2 : on ajoute les listes, vides. Les persos ne changent pas.
    // structuredClone : chaque sauvegarde a SES listes, pas une référence
    // partagée vers LISTES_VIDES (sinon remplir l'une remplirait "l'original").
    donnees.listes = structuredClone(LISTES_VIDES);
    donnees.version = 2;
  }
  if (donnees.version === 2) {
    // 2 → 3 : chaque perso reçoit cree = true. Les persos qui existaient
    // déjà sont considérés comme terminés (pas de brouillon rétroactif).
    // forEach = ForEach Loop : on modifie chaque élément sur place.
    donnees.personnages.forEach((p) => { p.cree = true; });
    donnees.version = 3;
  }
  if (donnees.version === 3) {
    // 3 → 4 : caracs { agility: 2 } → { agility: { base: 2, modif: 0 } }.
    // La valeur existante devient la BASE, sans modificateur.
    donnees.personnages.forEach((p) => { p.caracs = versCaracs(p.caracs); });
    donnees.version = 4;
  }
  if (donnees.version === 4) {
    // 4 → 5 : liste des sous-classes (vide) + champ sousClasse sur chaque perso.
    donnees.listes.sousClasses = [];
    donnees.personnages.forEach((p) => { p.sousClasse = ""; });
    donnees.version = 5;
  }
  if (donnees.version === 5) {
    // 5 → 6 : chaque entrée de chaque liste reçoit une liste de capacités vide.
    // Object.values = les valeurs d'un objet (ici : les 4 tableaux de listes).
    Object.values(donnees.listes).forEach((liste) => {
      liste.forEach((e) => { e.capacites = []; });
    });
    donnees.version = 6;
  }
  if (donnees.version === 6) {
    // 6 → 7 : liste des domaines (vide) + domaines: [] sur chaque classe.
    donnees.listes.domaines = [];
    donnees.listes.classes.forEach((e) => { e.domaines = []; });
    donnees.version = 7;
  }
  if (donnees.version === 7) {
    // 7 → 8 : la défense, VIDE (null) sur chaque perso. On n'invente pas
    // de valeurs : le MJ les saisira en correction MJ ; en attendant la
    // fiche affichera "—".
    donnees.personnages.forEach((p) => { p.defense = defenseVide(); });
    donnees.version = 8;
  }
  if (donnees.version === 8) {
    // 8 → 9 : liste des cartes de domaine (vide) + cartes: [] sur chaque perso.
    // On ajoute les deux d'un coup : l'étape 2 (choix à la création) n'aura
    // pas besoin d'une nouvelle migration.
    donnees.listes.cartes = [];
    donnees.personnages.forEach((p) => { p.cartes = []; });
    donnees.version = 9;
  }
  if (donnees.version === 9) {
    // 9 → 10 : Compétence déduite du niveau. Expériences : 2 cases vides pour
    // un brouillon (à remplir), aucune pour un perso terminé (on n'invente
    // pas de noms : le MJ les ajoutera en correction).
    donnees.personnages.forEach((p) => {
      p.experiences = p.cree ? [] : experiencesDepart();
      p.competence = competenceAuNiveau(p.niveau);
    });
    donnees.version = 10;
  }
  if (donnees.version === 10) {
    // 10 → 11 : tout au rang 1 (Base) → rien ne disparaît des fiches ; au MJ
    // de dire dans ☰ Listes quelles capacités sont de rang 2 ou 3.
    donnees.listes.sousClasses.forEach((e) => {
      e.capacites.forEach((c) => { c.rang = 1; });
    });
    donnees.personnages.forEach((p) => {
      p.coffre = [];
      p.rangSousClasse = 1;
      p.montees = [];
    });
    donnees.version = 11;
  }
  if (donnees.version === 11) {
    // 11 → 12 : une table vide. Au MJ de choisir qui y est.
    donnees.table = tableNeuve();
    donnees.version = 12;
  }

  if (donnees.version !== VERSION_DONNEES) {
    // Version inconnue (ex. sauvegarde faite par une version PLUS RÉCENTE de l'app).
    console.warn("Version de données inconnue :", donnees.version);
    return null;
  }

  // .every = "est-ce que TOUS les éléments vérifient la condition ?"
  // (= ForEach + Branch, qui s'arrête au premier false)
  if (!donnees.personnages.every(persoValide)) {
    console.warn("Un perso a une forme inattendue");
    return null;
  }

  if (!tableValide(donnees.table)) {
    console.warn("La table a une forme inattendue");
    return null;
  }

  if (!listesValides(donnees.listes)) {
    console.warn("Les listes ont une forme inattendue");
    return null;
  }

  return donnees;
}

// Vérifie les listes : un objet avec les 3 tableaux attendus, chaque entrée
// ayant au moins un id et un nom (français, ou anglais pour les anciennes entrées).
function listesValides(l) {
  const capaciteOk = (c) => typeof c === "object" && c !== null
    && typeof c.nom === "string" && typeof c.texte === "string";
  const entreeOk = (e) => typeof e === "object" && e !== null
    && typeof e.id === "string"
    && (typeof e.fr === "string" || typeof e.en === "string")
    && Array.isArray(e.capacites) && e.capacites.every(capaciteOk);
  return typeof l === "object" && l !== null
    && Object.keys(LISTES_VIDES).every((cle) => Array.isArray(l[cle]) && l[cle].every(entreeOk))
    // Une sous-classe doit dire à quelle classe elle appartient.
    && l.sousClasses.every((e) => typeof e.classe === "string"
      && e.capacites.every((c) => [1, 2, 3].includes(c.rang)))
    // Un domaine a une couleur valide ; une classe, une liste d'ids de domaines.
    && l.domaines.every((e) => typeof e.couleur === "string" && RE_COULEUR.test(e.couleur))
    && l.classes.every((e) => Array.isArray(e.domaines) && e.domaines.every((d) => typeof d === "string"))
    // Une carte : son domaine, un niveau et un rappel en nombres, un type connu, un texte.
    && l.cartes.every((e) => typeof e.domaine === "string"
      && Number.isInteger(e.niveau) && Number.isInteger(e.rappel)
      && TYPES_CARTE.some(([id]) => id === e.type)
      && typeof e.texte === "string");
}

// La défense d'un nouveau perso (et des vieux persos migrés) : rien de saisi.
// null ≠ 0 : 0 est une vraie valeur (0 emplacement d'armure = pas d'armure),
// null veut dire "pas encore rempli".
function defenseVide() {
  return { evasion: null, seuilMajeur: null, seuilGrave: null, armure: { actuel: 0, max: null } };
}

// Les 4 valeurs saisies à la main : [clé, label, bornes].
// Comme CARACS : une seule liste pour l'édition, la validation et (étapes
// 2-3) l'affichage. L'armure est rangée à part (defense.armure.max) car
// elle a aussi un "actuel" (emplacements cochés), comme les PV.
// ⚠️ Bornes PROVISOIRES (armure max 12 : à vérifier SRD).
const CHAMPS_DEFENSE = [
  { cle: "evasion", label: TEXTES.evasion, min: 0, max: 30 },
  { cle: "armure", label: TEXTES.armure, min: 0, max: 12 },
  { cle: "seuilMajeur", label: TEXTES.seuilMajeur, min: 1, max: 99 },
  { cle: "seuilGrave", label: TEXTES.seuilGrave, min: 1, max: 99 },
];

// Lire / écrire une valeur de défense sans se soucier du cas "armure".
function valeurDefense(perso, cle) {
  return cle === "armure" ? perso.defense.armure.max : perso.defense[cle];
}
function ecrireDefense(perso, cle, valeur) {
  if (cle === "armure") {
    const a = perso.defense.armure;
    a.max = valeur;
    // Même piège que modifierMax : 4 cochés puis max passé à 3 → on ramène.
    a.actuel = Math.min(a.actuel, valeur ?? 0);   // ?? = "si null, alors 0"
  } else {
    perso.defense[cle] = valeur;
  }
}

// Vérifie qu'un perso a bien tous les morceaux dont l'affichage a besoin.
// Utile surtout pour l'import : un fichier peut venir de n'importe où.
function persoValide(p) {
  const estObjet = (x) => typeof x === "object" && x !== null;
  const resOk = (r) => estObjet(r) && typeof r.actuel === "number" && typeof r.max === "number";
  return estObjet(p)
    && typeof p.id === "string"
    && typeof p.nom === "string"
    && typeof p.niveau === "number"
    && typeof p.cree === "boolean"
    && typeof p.sousClasse === "string"
    && Array.isArray(p.cartes) && p.cartes.every((id) => typeof id === "string")
    && Array.isArray(p.experiences)
    && p.experiences.every((x) => estObjet(x) && typeof x.nom === "string" && Number.isInteger(x.bonus))
    && Number.isInteger(p.competence)
    && Array.isArray(p.coffre) && p.coffre.every((id) => typeof id === "string")
    && [1, 2, 3].includes(p.rangSousClasse)
    && Array.isArray(p.montees)
    && p.montees.every((m) => estObjet(m) && Number.isInteger(m.niveau) && estObjet(m.avant)
      && Array.isArray(m.ameliorations)
      && m.ameliorations.every((a) => estObjet(a) && typeof a.type === "string" && Number.isInteger(a.palier)
        && (a.caracs === undefined || Array.isArray(a.caracs))))
    && estObjet(p.caracs)
    // Une carac = { base, modif }. base null est permis seulement pour un
    // brouillon (= valeur pas encore placée à la création).
    && CARACS.every(([cle]) => {
      const c = p.caracs[cle];
      return estObjet(c)
        && typeof c.modif === "number"
        && (typeof c.base === "number" || (!p.cree && c.base === null));
    })
    && estObjet(p.ressources)
    && RESSOURCES.every(([cle]) => resOk(p.ressources[cle]))
    // Défense : chaque valeur est un nombre OU null (pas encore saisie).
    && estObjet(p.defense)
    && estObjet(p.defense.armure)
    && typeof p.defense.armure.actuel === "number"
    && CHAMPS_DEFENSE.every((c) => {
      const v = valeurDefense(p, c.cle);
      return v === null || typeof v === "number";
    });
}

// Lit un slot et renvoie l'objet, ou null si vide / illisible.
function lireSlot(cle) {
  const texte = localStorage.getItem(cle);
  if (texte === null) return null;
  try {
    return JSON.parse(texte); // texte → objet
  } catch (erreur) {
    console.warn("Sauvegarde illisible :", cle, erreur);
    return null;
  }
}

function charger() {
  // 1. Cas normal : il y a une sauvegarde → on la migre si besoin
  const brut = lireSlot(CLE_SAUVEGARDE);
  if (brut !== null) {
    // FILET : le format va changer → on garde une copie de l'ancien texte
    // (une clé par version), au cas où la conversion aurait un bug.
    // Avant migrer(), qui modifie l'objet sur place.
    if (typeof brut.version === "number" && brut.version < VERSION_DONNEES) {
      localStorage.setItem(`${CLE_SAUVEGARDE}-avant-migration-v${brut.version}`, localStorage.getItem(CLE_SAUVEGARDE));
    }
    const donnees = migrer(brut);
    if (donnees) return donnees;
  }

  // 1b. FILET DE SÉCURITÉ : une sauvegarde existe mais on n'a pas pu la lire
  // (JSON cassé, version inconnue...). Sans ça, on repartirait des persos par
  // défaut et le sauvegarder() du démarrage ÉCRASERAIT les vraies données.
  // On met donc le texte brut de côté, sous une autre clé, avant de continuer.
  const texteIllisible = localStorage.getItem(CLE_SAUVEGARDE);
  if (texteIllisible !== null) {
    localStorage.setItem(CLE_SAUVEGARDE + "-secours", texteIllisible);
    console.warn("Sauvegarde illisible mise de côté sous", CLE_SAUVEGARDE + "-secours");
  }

  // 2. Premier lancement de CETTE version : on part des persos par défaut...
  const nouvelleListe = structuredClone(personnagesParDefaut);

  // ...mais si l'ancienne version avait sauvegardé UN perso, on le récupère
  // à la place du premier perso par défaut. C'est une "migration" :
  // convertir une vieille sauvegarde au nouveau format.
  const ancienPerso = lireSlot(ANCIENNE_CLE);
  if (ancienPerso) nouvelleListe[0] = ancienPerso;

  return { personnages: nouvelleListe, listes: structuredClone(LISTES_VIDES), table: tableNeuve() };
}

// charger() renvoie un objet ; on le "déballe" en deux variables
// (= Break Struct). Écrire { personnages, listes } à gauche du = revient à :
//   personnages = resultat.personnages ; listes = resultat.listes
// (table: tableActive = "sors le champ table, mais appelle-le tableActive")
let { personnages, listes, table: tableActive } = charger();

// Quel perso est ouvert ? null = on est sur l'écran liste.
// C'est un "état" de l'interface : il n'est pas sauvegardé.
let persoOuvertId = null;

// La fiche est-elle en mode édition ? (état d'interface, non sauvegardé)
let modeEdition = false;

// Écran "spécial" affiché par-dessus la liste / la fiche :
//   null = aucun (liste ou fiche selon persoOuvertId), "listes", "apropos",
//   "entree" (modification d'une entrée de liste).
// Un seul état au lieu d'un booléen par écran : impossible d'en avoir
// deux "ouverts" en même temps. (État d'interface, non sauvegardé.)
let ecran = null;

// Quelle entrée de liste est en cours de modification (écran "entree"), ou null :
//   { cle, id, classe, brouillon, original }
//   id null        = création (d'une sous-classe, rattachée à classe)
//   brouillon      = COPIE de l'entrée que l'écran modifie à chaque frappe
//   original       = la même copie, intacte, pour savoir s'il y a eu des changements
// Rien ne touche la vraie liste avant "✓ Enregistrer". État d'interface.
let entreeEditee = null;

// Montée de niveau en cours (écran "montee"), ou null. C'est un BROUILLON :
// le perso n'est pas touché avant "✓ Passer au niveau N". Forme : ouvrirMontee().
let montee = null;

// Repos en cours (écran "repos"), ou null. Brouillon aussi : ouvrirRepos().
let repos = null;

// Quelle carte du deck est affichée (0 = la première). État d'interface,
// gardé à part car rendre() redessine toute la fiche à chaque +/− :
// sans ça, le deck reviendrait à la 1re carte à chaque clic sur les PV.
let indexDeck = 0;

// Carte visée par un bouton ◀ ▶ pendant son animation (null sinon).
// Pendant l'animation, la position passe par des valeurs intermédiaires :
// sans ce verrou, le compteur reculerait et un 2e tap rapide irait au
// mauvais endroit.
let cibleDeck = null;
let minuterieDeck = null;

// Ouvre l'écran d'entrée : prépare le brouillon (copie profonde).
// parent = id de la classe (nouvelle sous-classe) ou du domaine (nouvelle
// carte) ; null pour modifier une entrée existante (on lit son parent).
function ouvrirEntree(cle, id, parent) {
  const e = id ? trouverEntree(cle, id) : { fr: "", en: "", capacites: [] };
  const copie = { fr: e.fr || "", en: e.en || "", capacites: structuredClone(e.capacites || []) };
  if (cle === "domaines") copie.couleur = couleurSure(e.couleur);
  // Toujours 2 cases pour les 2 domaines d'une classe ("" = aucun).
  if (cle === "classes") copie.domaines = [(e.domaines || [])[0] || "", (e.domaines || [])[1] || ""];
  if (cle === "cartes") {
    // Dans le brouillon, niveau et rappel restent du TEXTE (c'est ce que
    // renvoie un <select>) ; on les reconvertit en nombres à l'enregistrement.
    copie.niveau = String(e.niveau ?? NIVEAU_CARTE.min);   // ?? = "si null/undefined, alors…"
    copie.type = e.type || TYPES_CARTE[0][0];
    copie.rappel = String(e.rappel ?? 0);
    copie.texte = e.texte || "";
  }
  const lien = PARENTS[cle];
  entreeEditee = {
    cle, id,
    parent: id ? (lien ? e[lien.champ] : null) : parent,
    brouillon: copie, original: structuredClone(copie),
  };
  ecran = "entree";
}

// Un menu <select> de nombres de min à max, branché sur le brouillon.
// Array.from({ length: n }, (_, i) => …) = une boucle For qui fabrique un tableau.
function menuNombres(champ, min, max, valeur) {
  const options = Array.from({ length: max - min + 1 }, (_, i) => min + i)
    .map((n) => `<option value="${n}" ${String(n) === valeur ? "selected" : ""}>${n}</option>`)
    .join("");
  return `<select data-brouillon="${champ}">${options}</select>`;
}

// Les champs propres à une carte de domaine, sur l'écran d'entrée.
function champsCarte(b) {
  return `
    <label class="champ">${TEXTES.niveauCarte}
      ${menuNombres("niveau", NIVEAU_CARTE.min, NIVEAU_CARTE.max, b.niveau)}
    </label>
    <label class="champ">${TEXTES.typeCarte}
      <select data-brouillon="type">
        ${TYPES_CARTE.map(([id, label]) => `<option value="${id}" ${b.type === id ? "selected" : ""}>${label}</option>`).join("")}
      </select>
    </label>
    <label class="champ">${TEXTES.rappel}
      ${menuNombres("rappel", RAPPEL_CARTE.min, RAPPEL_CARTE.max, b.rappel)}
    </label>
    <label class="champ">${TEXTES.texteCarte}
      <textarea rows="8" data-brouillon="texte">${echapper(b.texte)}</textarea>
    </label>
  `;
}

// Le label d'un type de carte ("sort" → "Sort").
function labelType(id) {
  const t = TYPES_CARTE.find(([i]) => i === id);
  return t ? t[1] : id;
}

// Le brouillon a-t-il changé ? Comparer deux objets champ par champ est
// long ; on compare leur version texte JSON (assez fiable ici).
function brouillonModifie() {
  return entreeEditee
    && JSON.stringify(entreeEditee.brouillon) !== JSON.stringify(entreeEditee.original);
}

// Nettoie les capacités du brouillon avant d'enregistrer :
// espaces en trop retirés, capacités complètement vides ignorées.
// Renvoie le tableau propre, ou null si une capacité a un texte sans nom.
function capacitesPropres(capacites) {
  const propres = capacites
    // rang : seulement pour les sous-classes. Le <select> donne du texte → Number.
    .map((c) => ({ nom: c.nom.trim(), texte: c.texte.trim(), ...(c.rang ? { rang: Number(c.rang) } : {}) }))
    .filter((c) => c.nom || c.texte);
  if (propres.some((c) => !c.nom)) {
    alert(TEXTES.capaciteSansNom);
    return null;
  }
  return propres;
}

// Champs pour lesquels le MJ vient de choisir "Other…" mais n'a encore rien
// tapé. Sans ça, un champ vide afficherait "— Choose —" et la saisie libre
// disparaîtrait aussitôt. Un Set = une collection SANS doublons (= un Set
// en Blueprint) : .add(), .delete(), .has(). État d'interface, non sauvegardé.
let champsAutre = new Set();

// Copie du perso prise en ENTRANT en correction MJ (= un "snapshot").
// Les modifs sont sauvegardées à chaque frappe ; "✕ Cancel" remet cette
// copie à la place du perso modifié. null = pas de correction en cours.
let copieAvantCorrection = null;

// À la création : la valeur "dans la main" (touchée dans la réserve ou
// reprise d'une carac), ou null si rien n'est sélectionné. État d'interface.
let jetonSelectionne = null;

// En mode jeu : quelle carac a son réglage de modificateur ouvert ? (null = aucune)
let caracOuverte = null;

// Retrouver un perso par son id : .find parcourt le tableau et renvoie
// le premier élément qui vérifie la condition (= un "Find" sur un Array
// avec une condition, ou un ForEach + Branch + Break).
function trouverPerso(id) {
  return personnages.find((p) => p.id === id);
}

// --- 1c. CRÉER / SUPPRIMER ----------------------------------

// Fabrique un perso "vierge" (= Make Struct avec des valeurs par défaut).
// L'id doit être UNIQUE : Date.now() = nb de millisecondes depuis 1970,
// donc deux clics ne donnent jamais le même nombre.
function nouveauPerso() {
  return {
    id: "perso-" + Date.now(),
    nom: "",            // vide exprès : la validation exige un vrai nom
    ascendance: "",
    communaute: "",
    classe: "",
    sousClasse: "",
    cartes: [],         // ids des cartes de domaine (choisies à l'étape 2)
    niveau: 1,
    cree: false,        // brouillon : la fiche s'ouvre en écran de création
    // null = pas encore placée (le MJ répartit PRESET_CARACS à la création)
    caracs: versCaracs({ agility: null, strength: null, finesse: null, instinct: null, presence: null, knowledge: null }),
    ressources: {
      pv:     { actuel: 6, max: 6 },   // ⚠️ à vérifier selon la classe
      stress: { actuel: 0, max: 6 },
      espoir: { actuel: 2, max: 6 },
    },
    defense: defenseVide(),
    experiences: experiencesDepart(),
    competence: 1,      // recalculée depuis le niveau à la validation
    coffre: [],         // ids des cartes rangées (toujours AUSSI dans cartes)
    rangSousClasse: 1,
    montees: [],        // historique des montées de niveau
  };
}

function ajouterPerso() {
  const perso = nouveauPerso();
  personnages.push(perso);   // .push = "Add" sur un Array : ajoute à la fin
  sauvegarder();
  return perso;
}

function dupliquerPerso(perso) {
  const copie = structuredClone(perso);
  copie.id = "perso-" + Date.now();
  copie.nom = perso.nom + TEXTES.suffixeCopie;
  personnages.push(copie);
  sauvegarder();
  return copie;
}

function supprimerPerso(id) {
  // .filter garde tous les éléments qui vérifient la condition :
  // ici, tous SAUF celui qui a cet id. On obtient un NOUVEAU tableau.
  personnages = personnages.filter((p) => p.id !== id);
  tableActive.persos = tableActive.persos.filter((x) => x !== id);
  sauvegarder();
}

// --- 1c bis. LES LISTES : ajouter / retirer une entrée -------

// Fabrique un identifiant à partir du nom :
//   "Né de la Mer !" → "ne-de-la-mer"
// C'est cet id qu'un perso enregistrera (étape 3c), JAMAIS le nom affiché :
// on pourra corriger une faute ou ajouter l'anglais sans casser les persos.
// Les /.../ sont des "expressions régulières" (des motifs de recherche) :
//   [^a-z0-9]+  = "un ou plusieurs caractères qui ne sont NI lettre NI chiffre"
//   ^-|-$       = "un tiret au tout début OU à la toute fin"
function versId(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // retire les accents : é → e
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Le nom affiché d'une entrée : le français, sinon l'anglais
// (les entrées créées quand l'app était en anglais n'ont que "en").
function nomEntree(e) {
  return e.fr || e.en;
}

// Un autre élément de la liste porte-t-il déjà ce nom ? On compare les
// noms "normalisés" (versId : sans accents ni majuscules), donc « Orc »
// et « orc » sont des doublons. sauf = l'id à ignorer (l'entrée qu'on
// est en train de modifier : elle a forcément son propre nom).
// .some = "est-ce qu'AU MOINS UN élément vérifie la condition ?"
function nomPris(cle, fr, sauf) {
  return listes[cle].some((e) => e.id !== sauf && versId(nomEntree(e)) === versId(fr));
}

// Fabrique un id qui n'existe pas encore dans la liste : "orc", sinon
// "orc-2", "orc-3"... Utile car un id ne change JAMAIS, même si on renomme
// l'entrée : "orc" renommé en « Ogre » garde l'id "orc", et un nouvel
// « Orc » ajouté ensuite doit prendre un autre id.
function idLibre(cle, fr) {
  // Nom fait uniquement de symboles ("???") → base vide : on en fabrique une.
  const base = versId(fr) || "entree-" + Date.now();
  let id = base;
  let n = 2;
  while (listes[cle].some((e) => e.id === id)) {
    id = `${base}-${n}`;
    n++;
  }
  return id;
}

// Les champs propres à certaines listes, avec leur valeur de départ.
function champsEnPlus(cle) {
  if (cle === "domaines") return { couleur: COULEUR_DEFAUT };
  if (cle === "classes") return { domaines: [] };
  return {};
}

// Renvoie true si l'ajout a réussi, false sinon (nom vide, doublon).
// extra = champs en plus pour certaines listes (ex. { classe: "id" } pour
// une sous-classe). ...extra = "étale" ses champs dans la nouvelle entrée.
function ajouterEntree(cle, fr, en, extra = {}) {
  fr = fr.trim();
  en = en.trim();
  if (!fr) {
    alert(TEXTES.nomManquant);
    return false;
  }
  if (nomPris(cle, fr, null)) {
    alert(TEXTES.doublon(fr));
    return false;
  }
  // capacites: [] d'abord, puis ...extra (qui peut le remplacer).
  listes[cle].push({ id: idLibre(cle, fr), fr: fr, en: en, capacites: [], ...extra });
  sauvegarder();
  return true;
}

// Modifie le nom d'une entrée. L'id NE CHANGE PAS : c'est lui que les
// persos stockent (classe: "seraphin"). Comme le Row Name d'une Data
// Table : on peut changer tout le contenu de la ligne, mais si on
// renommait la ligne, tout ce qui pointe dessus serait cassé.
// Résultat : renommer une classe met à jour tous les persos d'un coup.
// extra = champs propres à la liste (couleur d'un domaine, domaines d'une classe).
function modifierEntree(cle, id, fr, en, capacites, extra = {}) {
  fr = fr.trim();
  en = en.trim();
  if (!fr) {
    alert(TEXTES.nomManquant);
    return false;
  }
  if (nomPris(cle, fr, id)) {
    alert(TEXTES.doublon(fr));
    return false;
  }
  const entree = trouverEntree(cle, id);
  if (!entree) return false;
  entree.fr = fr;
  entree.en = en;
  entree.capacites = capacites;
  // Object.assign = copie les champs de extra dans entree (≈ Set Members).
  Object.assign(entree, extra);
  sauvegarder();
  return true;
}

function retirerEntree(cle, id) {
  listes[cle] = listes[cle].filter((e) => e.id !== id);
  // Retirer une classe retire aussi ses sous-classes (en cascade) :
  // sinon elles resteraient orphelines, invisibles dans ☰ Listes.
  if (cle === "classes") {
    listes.sousClasses = listes.sousClasses.filter((e) => e.classe !== id);
  }
  // Pareil : retirer un domaine retire ses cartes.
  if (cle === "domaines") {
    listes.cartes = listes.cartes.filter((e) => e.domaine !== id);
  }
  sauvegarder();
}

// COMMENT LIRE ascendance / communaute / classe d'un perso :
//   - "" ou "?"              → pas encore choisi
//   - un id d'une liste      → on affiche le nom de cette entrée
//   - autre chose            → texte libre ("Other…"), affiché tel quel
// Pas de migration nécessaire : les anciens textes libres restent valables.
// ⚠️ Dette assumée : un même champ contient soit un id, soit du texte.
// Si on retire une entrée de la liste, son id devient un texte libre
// "orphelin" (ex. "sea-born") : moche mais rien ne casse.
function estVide(valeur) {
  return valeur === "" || valeur === "?";
}

function trouverEntree(cleListe, id) {
  return listes[cleListe].find((e) => e.id === id);
}

// Le texte à afficher pour ce champ.
function nomChoix(cleListe, valeur) {
  if (estVide(valeur)) return "?";
  const entree = trouverEntree(cleListe, valeur);
  return entree ? nomEntree(entree) : valeur;
}

// --- La répartition des caracs à la création ---
// La RÉSERVE n'est pas stockée : on la recalcule = PRESET_CARACS moins les
// valeurs déjà posées. Une seule source de vérité (perso.caracs), donc
// impossible d'avoir une réserve et des caracs qui se contredisent.
// .splice(i, 1) = retirer 1 élément à l'index i (= Remove Index).
function reserve(perso) {
  const restant = [...PRESET_CARACS];
  CARACS.forEach(([cle]) => {
    const v = perso.caracs[cle].base;
    if (v === null) return;
    const i = restant.indexOf(v);   // indexOf = Find : -1 si absent
    if (i !== -1) restant.splice(i, 1);
  });
  return restant;
}

// Les valeurs posées viennent-elles bien du preset ? (faux pour un brouillon
// créé avant cette version, qui a six 0 : il faut le remettre à vide)
function repartitionCoherente(perso) {
  const restant = [...PRESET_CARACS];
  return CARACS.every(([cle]) => {
    const v = perso.caracs[cle].base;
    if (v === null) return true;
    const i = restant.indexOf(v);
    if (i === -1) return false;
    restant.splice(i, 1);
    return true;
  });
}

function preparerBrouillon(perso) {
  if (perso && !perso.cree && !repartitionCoherente(perso)) {
    CARACS.forEach(([cle]) => { perso.caracs[cle].base = null; });
    sauvegarder();
  }
}

// Les entrées proposées pour un champ : toute la liste, ou seulement
// celles rattachées au parent (les sous-classes de la classe choisie).
// .filter = garder les éléments qui vérifient la condition.
function entreesPour(perso, c) {
  const toutes = listes[c.liste];
  if (!c.parent) return toutes;
  return toutes.filter((e) => e.classe === perso[c.parent]);
}

// Le choix actuel est-il acceptable pour valider ?
//   - champ avec "Autre…" : n'importe quel texte non vide ;
//   - champ sans "Autre…" : un id qui existe dans les entrées proposées.
function choixValide(perso, c) {
  const valeur = perso[c.champ];
  if (estVide(valeur)) return false;
  if (c.autre) return true;
  return entreesPour(perso, c).some((e) => e.id === valeur);
}

// --- Les cartes de domaine à la création ---
// Les cartes proposées : celles des domaines de la classe choisie, au bon
// niveau. .includes(x) = "Contains" sur un Array.
function cartesProposees(perso) {
  const classe = trouverEntree("classes", perso.classe);
  if (!classe) return [];
  return trierCartes(listes.cartes.filter((c) =>
    classe.domaines.includes(c.domaine) && c.niveau === CARTES_CREATION.niveau));
}

// Parmi les ids stockés sur le perso, ceux qui sont encore valables.
// Une carte a pu être retirée ou changer de niveau dans ☰ Listes entre-temps :
// on compte toujours CECI, jamais perso.cartes.length directement.
function cartesChoisies(perso) {
  const proposees = cartesProposees(perso);
  return perso.cartes.filter((id) => proposees.some((c) => c.id === id));
}

// Toucher une carte : choisie → on la rend ; sinon on l'ajoute s'il reste
// de la place. On repart des cartes VALABLES : les vieux ids sont nettoyés.
function basculerCarte(perso, id) {
  const choisies = cartesChoisies(perso);
  if (choisies.includes(id)) {
    perso.cartes = choisies.filter((x) => x !== id);
  } else if (choisies.length < CARTES_CREATION.nombre && cartesProposees(perso).some((c) => c.id === id)) {
    perso.cartes = [...choisies, id];
  }
  sauvegarder();
}

// Les cartes d'un perso TERMINÉ : id → entrée de la liste. Un id dont la
// carte a été retirée de ☰ Listes donne undefined : .filter l'écarte.
function cartesDuPerso(perso) {
  return trierCartes(perso.cartes.map((id) => trouverEntree("cartes", id)).filter((c) => c));
}

// LE COFFRE. perso.cartes = TOUTES ses cartes ; perso.coffre = celles qui
// sont rangées. "Active" n'est pas stocké : c'est "dans cartes, pas dans coffre".
const ACTIVES_MAX = 5;   // vérifié SRD
function cartesActives(perso) {
  return cartesDuPerso(perso).filter((c) => !perso.coffre.includes(c.id));
}
function cartesAuCoffre(perso) {
  return cartesDuPerso(perso).filter((c) => perso.coffre.includes(c.id));
}

// Une carte ajoutée quand il y en a déjà 5 actives va directement au coffre.
function ajouterCartePerso(perso, id) {
  if (perso.cartes.includes(id)) return;
  if (cartesActives(perso).length >= ACTIVES_MAX) perso.coffre.push(id);
  perso.cartes.push(id);
}

function retirerCartePerso(perso, id) {
  perso.cartes = perso.cartes.filter((x) => x !== id);
  perso.coffre = perso.coffre.filter((x) => x !== id);
}

function rangerCarte(perso, id) {
  if (!perso.coffre.includes(id)) perso.coffre.push(id);
  sauvegarder();
}

// Rappeler une carte du coffre. payer = marquer son coût en Stress.
function rappelerCarte(perso, id, payer) {
  const carte = trouverEntree("cartes", id);
  if (!carte || cartesActives(perso).length >= ACTIVES_MAX) return;
  if (payer) {
    const stress = perso.ressources.stress;
    if (stress.actuel + carte.rappel > stress.max) {
      alert(TEXTES.pasAssezDeStress);
      return;
    }
    stress.actuel += carte.rappel;
  }
  perso.coffre = perso.coffre.filter((x) => x !== id);
  sauvegarder();
}

// Ce qui manque pour valider un brouillon. Renvoie la liste des labels
// manquants (tableau vide = tout est bon).
function champsManquants(perso) {
  const manquants = [];
  if (!perso.nom.trim()) manquants.push(TEXTES.nom);
  if (reserve(perso).length > 0) manquants.push(TEXTES.caracteristiques);
  CHAMPS_LISTE.forEach((c) => {
    if (!choixValide(perso, c)) manquants.push(c.label);
  });
  if (perso.experiences.some((x) => !x.nom.trim())) manquants.push(TEXTES.experiences);
  const nbCartes = cartesChoisies(perso).length;
  if (nbCartes !== CARTES_CREATION.nombre) {
    manquants.push(TEXTES.cartesManquantes(nbCartes, CARTES_CREATION.nombre));
  }
  CHAMPS_DEFENSE.forEach((c) => {
    if (valeurDefense(perso, c.cle) === null) manquants.push(c.label);
  });
  // Garde-fou anti faute de frappe (ex. 18 / 9 au lieu de 9 / 18).
  const d = perso.defense;
  if (d.seuilMajeur !== null && d.seuilGrave !== null && d.seuilGrave <= d.seuilMajeur) {
    manquants.push(TEXTES.seuilsIncoherents);
  }
  return manquants;
}

// --- 1d. LES BORNES -----------------------------------------
// Regroupées ici pour les retrouver facilement.
// ⚠️ Valeurs PROVISOIRES, à vérifier dans les règles officielles.
const BORNES = {
  niveau: { min: 1, max: 10 },
  carac:  { min: -5, max: 9 },
  modif:  { min: -5, max: 5 },
  maxRessource: { min: 1, max: 20 },
  competence: { min: 1, max: 6 },       // vérifié : 6 cases sur la fiche officielle
  experience: { min: 0, max: 10 },
};

// borner = Clamp : force une valeur à rester entre min et max.
function borner(valeur, min, max) {
  return Math.min(max, Math.max(min, valeur));
}

// --- 2. L'AFFICHAGE -----------------------------------------

// Affiche +2 au lieu de 2 pour les valeurs positives (convention des JDR).
function signe(n) {
  return n > 0 ? `+${n}` : `${n}`;
}

// "Gardien · Rempart · Orc · Village", dans l'ordre de CHAMPS_LISTE.
// Une seule fonction pour la liste des persos ET la fiche : même ordre partout.
function resumeIdentite(perso) {
  return CHAMPS_LISTE.map((c) => echapper(nomChoix(c.liste, perso[c.champ]))).join(" · ");
}

// Le niveau dans un petit cercle. aria-label = ce que lit un lecteur
// d'écran (sinon il dirait juste "1").
function pastilleNiveau(n) {
  return `<span class="niveau" aria-label="${TEXTES.niveauLong(n)}">${n}</span>`;
}

function nomAffiche(perso) {
  return  perso.nom.trim() || TEXTES.sansNom;
}

// SÉCURITÉ : le texte tapé par l'utilisateur est injecté dans du HTML.
// Un nom comme "<b>Bob" serait interprété comme une balise et casserait
// la page. echapper() remplace les caractères spéciaux par leur version
// "texte" (&lt; = "<" affiché, pas interprété). À utiliser sur TOUT texte
// venant de l'utilisateur.
function echapper(texte) {
  return String(texte)
    .replaceAll("&", "&amp;")   // en premier, sinon on ré-échappe les suivants
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Écran LISTE : un bouton par personnage.
// .map transforme CHAQUE élément du tableau (perso → bout de HTML),
// puis .join("") colle tous les bouts ensemble en un seul texte.
function afficherListe() {
  // Une carte cliquable par perso ; servie 2 fois : la table, puis les autres.
  const cartePerso = (p) => `
    <button class="carte-perso" data-action="ouvrir" data-id="${p.id}">
      <span class="ligne-nom">
        <strong>${echapper(nomAffiche(p))}${p.cree ? "" : ` <span class="badge">${TEXTES.brouillon}</span>`}</strong>
        ${pastilleNiveau(p.niveau)}
      </span>
      <span>${resumeIdentite(p)}</span>
      <span>${RESSOURCES.map(([cle, label]) => `${label} ${p.ressources[cle].actuel}/${p.ressources[cle].max}`).join(" · ")}</span>
    </button>
  `;
  const dedans = persosDeLaTable();
  const dehors = personnages.filter((p) => !dedans.includes(p));

  return `
    <h2>${TEXTES.titreTable(echapper(tableActive.nom.trim() || TEXTES.nomTableDefaut), dedans.length)}</h2>
    ${dedans.map(cartePerso).join("") || `<p class="aide">${TEXTES.tableVide}</p>`}
    <button class="retour plein" data-action="gerer-table">${TEXTES.gererTable}</button>
    <h2>${TEXTES.autresPersos(dehors.length)}</h2>
    ${dehors.map(cartePerso).join("")}
    <button class="ajouter" data-action="ajouter">${TEXTES.nouveauPerso}</button>
    <div class="barre fichiers">
      <button class="retour" data-action="exporter">${TEXTES.exporter}</button>
      <button class="retour" data-action="importer">${TEXTES.importer}</button>
    </div>
    <div class="barre fichiers">
      <button class="retour" data-action="listes">${TEXTES.boutonListes}</button>
      <button class="retour" data-action="apropos">${TEXTES.boutonAPropos}</button>
    </div>
  `;
}

// Écran À PROPOS : rien d'interactif, juste du texte.
// target="_blank" = ouvrir le lien dans un nouvel onglet ;
// rel="noopener" = sécurité standard qui va avec.
function afficherAPropos() {
  return `
    <button class="retour" data-action="retour">${TEXTES.retour}</button>
    <h2>${TEXTES.titreAPropos}</h2>
    <article class="fiche texte">
      <p><strong>Duality Companion</strong> · ${TEXTES.version(VERSION_APP, BUILD)}</p>
      <p>${TEXTES.presentation}</p>
      <h3>${TEXTES.titreDonnees}</h3>
      <p>${TEXTES.donnees}</p>
      <h3>${TEXTES.titreAvertissement}</h3>
      <p>${TEXTES.nonAffiliation}</p>
      <h3>${TEXTES.titreCredits}</h3>
      <p>${TEXTES.credits}</p>
      <p><a href="https://github.com/EnguerrandM/daggerheart-companion" target="_blank" rel="noopener">${TEXTES.codeSource}</a></p>
    </article>
  `;
}

// Écran MODIFIER UNE ENTRÉE. Contrairement à la fiche (sauvegarde à
// chaque frappe), ici rien n'est enregistré avant "✓ Enregistrer" :
// "✕ Annuler" n'a donc rien à défaire, il suffit de quitter l'écran.
// (Cet écran accueillera les capacités à l'étape 3.)
// Les 2 menus "Domaine 1 / Domaine 2" de l'écran d'une classe.
// data-domaine = l'index (0 ou 1) dans brouillon.domaines.
function choixDomaines(b) {
  const menus = [0, 1].map((i) => `
    <label class="champ">${TEXTES.domaineN(i + 1)}
      <select data-domaine="${i}">
        <option value="">${TEXTES.aucunDomaine}</option>
        ${trier(listes.domaines).map((d) =>
          `<option value="${d.id}" ${b.domaines[i] === d.id ? "selected" : ""}>${echapper(nomEntree(d))}</option>`
        ).join("")}
      </select>
    </label>
  `).join("");
  return menus + `<p class="aide">${TEXTES.aideDomaines}</p>`;
}

function afficherEditionEntree() {
  const { cle, id, parent, brouillon: b } = entreeEditee;
  const lien = PARENTS[cle];
  const nomParent = lien ? echapper(nomChoix(lien.liste, parent)) : "";
  const titre = id
    ? TEXTES.titreEditionEntree(echapper(nomEntree(trouverEntree(cle, id))))
    : cle === "cartes" ? TEXTES.titreNouvelleCarte(nomParent) : TEXTES.titreNouvelleSousClasse(nomParent);
  // Pour une sous-classe ou une carte, on rappelle son parent sous le titre.
  const sousTitre = id && lien
    ? `<p class="aide">${cle === "cartes" ? TEXTES.carteDe(nomParent) : TEXTES.sousClasseDe(nomParent)}</p>`
    : "";

  // Une carte d'édition par capacité. data-index = sa place dans le tableau
  // (comme l'index d'un ForEach), pour savoir laquelle modifier/retirer.
  const blocsCapacites = b.capacites.map((c, i) => `
    <div class="capacite-edition">
      <div class="barre">
        <span class="label-capacite">${TEXTES.capaciteN(i + 1)}</span>
        <button class="retirer-capacite" data-action="retirer-capacite" data-index="${i}">✕</button>
      </div>
      <label class="champ">${TEXTES.nomCapacite}
        <input type="text" data-cap-champ="nom" data-index="${i}" value="${echapper(c.nom)}">
      </label>
      ${cle === "sousClasses" ? `
        <label class="champ">${TEXTES.rang}
          <select data-cap-champ="rang" data-index="${i}">
            ${TEXTES.rangsSousClasse.map((nom, j) =>
              `<option value="${j + 1}" ${Number(c.rang) === j + 1 ? "selected" : ""}>${nom}</option>`).join("")}
          </select>
        </label>` : ""}
      <label class="champ">${TEXTES.texteCapacite}
        <textarea rows="5" data-cap-champ="texte" data-index="${i}">${echapper(c.texte)}</textarea>
      </label>
    </div>
  `).join("");

  return `
    <button class="retour" data-action="annuler-entree">${TEXTES.annuler}</button>
    <h2>${titre}</h2>
    ${sousTitre}
    <article class="fiche">
      <label class="champ">${TEXTES.nomFr}
        <input type="text" data-brouillon="fr" value="${echapper(b.fr)}">
      </label>
      <label class="champ">${TEXTES.nomEn}
        <input type="text" data-brouillon="en" value="${echapper(b.en)}">
      </label>
      ${cle === "domaines" ? `
        <label class="champ">${TEXTES.couleur}
          <input type="color" data-brouillon="couleur" value="${couleurSure(b.couleur)}">
        </label>
      ` : cle === "cartes" ? champsCarte(b) : `
        ${cle === "classes" ? choixDomaines(b) : ""}
        <h3>${TEXTES.capacites}</h3>
        ${cle === "sousClasses" ? `<p class="aide">${TEXTES.aideRangs}</p>` : ""}
        ${blocsCapacites}
        <button class="petit-ajout" data-action="ajouter-capacite">${TEXTES.ajouterCapacite}</button>
      `}
    </article>
    <button class="ajouter" data-action="enregistrer-entree">${TEXTES.enregistrer}</button>
  `;
}

// [...tableau] = une COPIE, qu'on trie pour l'affichage sans toucher
// à l'ordre stocké. localeCompare = comparaison alphabétique propre.
function trier(entrees) {
  return [...entrees].sort((a, b) => nomEntree(a).localeCompare(nomEntree(b)));
}

// Petites pastilles de couleur devant un domaine (sa couleur) ou une
// classe (les couleurs de ses domaines). Rien pour les autres listes.
function pastillesCouleur(cle, e) {
  const couleurs = cle === "domaines" ? [e.couleur] : cle === "classes" ? couleursClasse(e) : [];
  return couleurs.map((c) => `<span class="pastille-couleur" style="background:${couleurSure(c)}"></span>`).join("");
}

// Les couleurs des domaines d'une classe (0, 1 ou 2), domaines retirés ignorés.
function couleursClasse(classe) {
  if (!classe) return [];
  return (classe.domaines || [])
    .map((id) => trouverEntree("domaines", id))
    .filter((d) => d)
    .map((d) => couleurSure(d.couleur));
}

// Une ligne d'entrée : nom (+ nom anglais), boutons ✎ et ✕.
// classeEnPlus = classe CSS en plus ("sous-entree" pour le décalage).
function ligneEntree(cle, e, classeEnPlus) {
  return `
    <li class="entree ${classeEnPlus}">
      <span>${cle === "cartes" ? `<span class="secondaire">${TEXTES.niv(e.niveau)} · </span>` : ""}${pastillesCouleur(cle, e)}${echapper(nomEntree(e))}${cle === "cartes" ? ` <span class="secondaire">· ${labelType(e.type)}</span>` : ""}${e.fr && e.en ? ` <span class="secondaire">· ${echapper(e.en)}</span>` : ""}${e.capacites.length ? ` <span class="secondaire">· ${TEXTES.nbCapacites(e.capacites.length)}</span>` : ""}</span>
      <span class="boutons-entree">
        <button class="editer" data-action="editer-entree" data-cle="${cle}" data-id="${e.id}">✎</button>
        <button data-action="retirer-entree" data-cle="${cle}" data-id="${e.id}">✕</button>
      </span>
    </li>
  `;
}

// Sous une classe : ses sous-classes (décalées) + un bouton pour en ajouter.
// Dans les DONNÉES, les sous-classes sont une liste à part (avec un champ
// classe) ; c'est seulement l'AFFICHAGE qui les range sous leur classe.
function sousClassesDe(classe) {
  const sous = trier(listes.sousClasses.filter((s) => s.classe === classe.id));
  return sous.map((s) => ligneEntree("sousClasses", s, "sous-entree")).join("") + `
    <li class="sous-entree">
      <button class="petit-ajout" data-action="nouvelle-sous-classe" data-classe="${classe.id}">${TEXTES.ajouterSousClasse}</button>
    </li>
  `;
}

// Des cartes triées par NIVEAU puis par nom (☰ Listes et création).
// .sort avec 2 critères : si les niveaux diffèrent, a.niveau - b.niveau
// (négatif = a d'abord) ; sinon (0, donc "faux") on compare les noms.
function trierCartes(cartes) {
  return [...cartes].sort((a, b) => a.niveau - b.niveau || nomEntree(a).localeCompare(nomEntree(b)));
}

// Sous un domaine : ses cartes (décalées) + un bouton pour en ajouter.
// Même principe que sousClassesDe().
function cartesDe(domaine) {
  const cartes = trierCartes(listes.cartes.filter((c) => c.domaine === domaine.id));
  return cartes.map((c) => ligneEntree("cartes", c, "sous-entree")).join("") + `
    <li class="sous-entree">
      <button class="petit-ajout" data-action="nouvelle-carte" data-domaine="${domaine.id}">${TEXTES.ajouterCarte}</button>
    </li>
  `;
}

// Écran GESTION DES LISTES : pour chaque liste, ses entrées + un mini
// formulaire d'ajout. Chaque champ a un id unique (nouveau-fr-classes...)
// pour qu'au clic sur "+ Add" on sache lequel lire.
function afficherGestionListes() {
  const blocs = LISTES.map(([cle, titre]) => {
    const lignes = trier(listes[cle]).map((e) =>
      ligneEntree(cle, e, "") + (cle === "classes" ? sousClassesDe(e) : cle === "domaines" ? cartesDe(e) : "")
    ).join("");

    return `
      <article class="fiche bloc-liste">
        <h3>${titre} (${listes[cle].length})</h3>
        ${lignes ? `<ul class="entrees">${lignes}</ul>` : `<p class="vide">${TEXTES.listeVide}</p>`}
        <label class="champ">${TEXTES.nomFr}
          <input type="text" id="nouveau-fr-${cle}">
        </label>
        <label class="champ">${TEXTES.nomEn}
          <input type="text" id="nouveau-en-${cle}">
        </label>
        <button class="ajouter" data-action="ajouter-entree" data-cle="${cle}">${TEXTES.ajouterEntree}</button>
      </article>
    `;
  }).join("");

  return `
    <button class="retour" data-action="retour">${TEXTES.retour}</button>
    <h2>${TEXTES.titreListes}</h2>
    <button class="retour plein" data-action="envoyer-listes">${TEXTES.envoyerListes}</button>
    <p class="aide">${TEXTES.aideEnvoyerListes}</p>
    ${blocs}
  `;
}

// Une valeur de défense à afficher : "—" tant qu'elle n'est pas saisie.
function texteDefense(v) {
  return v === null ? "—" : v;
}

// Ligne des seuils : 1 [majeur] 2 [grave] 3.
// Les seuils sont dans les cases (c'est ce qu'on lit en jeu) ; les 1/2/3
// entre eux = nombre de PV à cocher selon les dégâts reçus.
function ligneSeuils(perso) {
  const d = perso.defense;
  return `
    <div class="seuils" aria-label="${TEXTES.seuils}">
      <span class="pv-degats">1</span>
      <span class="case-seuil">${texteDefense(d.seuilMajeur)}</span>
      <span class="pv-degats">2</span>
      <span class="case-seuil">${texteDefense(d.seuilGrave)}</span>
      <span class="pv-degats">3</span>
    </div>
  `;
}

// Un petit bouclier en SVG (dessin vectoriel). Le remplissage est géré
// en CSS (.bouclier.coche) : même dessin, deux états.
const SVG_BOUCLIER = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L20 5 V11 C20 16.5 16.5 20.5 12 22 C7.5 20.5 4 16.5 4 11 V5 Z"/></svg>`;

// Évasion en gros au milieu, puis une rangée de boucliers (un par
// emplacement d'armure). Pleins = cochés. Pas de chiffre "max" : le
// nombre de boucliers le montre déjà (choix d'Enguy).
function blocDefense(perso) {
  const a = perso.defense.armure;
  const n = a.max ?? 0;
  // Array.from({ length: n }, ...) = fabriquer n éléments (= For Loop 0 → n-1).
  const boucliers = Array.from({ length: n }, (_, i) => `
    <button class="bouclier ${i < a.actuel ? "coche" : ""}" data-action="armure" data-index="${i}"
      aria-label="${TEXTES.emplacementArmure(i + 1, n)}" aria-pressed="${i < a.actuel}">${SVG_BOUCLIER}</button>
  `).join("");
  return `
    <div class="defense">
      <div class="evasion">
        <span class="rond-evasion">${texteDefense(perso.defense.evasion)}</span>
        <span class="label-defense">${TEXTES.evasion}</span>
      </div>
      ${n > 0 ? `<div class="boucliers">${boucliers}</div>` : ""}
    </div>
  `;
}

// Bloc identité, version LECTURE.
function identiteLecture(perso) {
  return `
    <h2 class="ligne-nom">${echapper(nomAffiche(perso))} ${pastilleNiveau(perso.niveau)}</h2>
    <p>${resumeIdentite(perso)}</p>
  `;
}

// Un champ de saisie. data-champ = le nom de la propriété à modifier
// (même principe que data-ressource pour les boutons).
function champTexte(perso, champ, label) {
  return `
    <label class="champ">${label}
      <input type="text" data-champ="${champ}" value="${echapper(perso[champ])}">
    </label>
  `;
}

// Un menu déroulant (<select>) rempli depuis une liste, + "Autre…" si permis.
// data-choix = quel champ du perso ce menu modifie (comme data-champ).
// Si "Autre…" est choisi, un champ texte libre apparaît dessous.
// c = une ligne de CHAMPS_LISTE.
function champChoix(perso, c) {
  const { champ, liste, label } = c;   // déstructuration = Break Struct
  const valeur = perso[champ];

  // Sous-classe sans classe choisie : rien à proposer.
  if (c.parent && estVide(perso[c.parent])) {
    return `
      <label class="champ">${label}
        <select disabled><option>${TEXTES.choisir}</option></select>
        <span class="aide">${TEXTES.choisirClasseDabord}</span>
      </label>
    `;
  }

  const proposees = entreesPour(perso, c);
  const entree = proposees.find((e) => e.id === valeur);
  // Valeur ni vide ni dans la liste : ancien texte libre, ou entrée retirée.
  const horsListe = !estVide(valeur) && !entree;
  // On est en "Autre…" si le MJ vient de le choisir, OU si la valeur est
  // un texte hors liste ET que ce champ accepte le texte libre.
  const autre = c.autre && (champsAutre.has(champ) || horsListe);

  const triees = [...proposees].sort((a, b) => nomEntree(a).localeCompare(nomEntree(b)));
  // selected = l'option affichée par défaut. ${cond ? "selected" : ""}
  // n'écrit le mot que pour la bonne option.
  const options = triees.map((e) =>
    `<option value="${e.id}" ${entree === e ? "selected" : ""}>${echapper(nomEntree(e))}</option>`
  ).join("");
  // Champ SANS "Autre…" qui contient quand même un texte hors liste (vieux
  // perso) : on l'affiche tel quel pour ne pas le perdre en silence.
  // Il ne sera pas accepté à la validation : il faudra choisir dans la liste.
  const optionHorsListe = horsListe && !c.autre
    ? `<option value="${echapper(valeur)}" selected>${echapper(TEXTES.horsListe(nomChoix(liste, valeur)))}</option>`
    : "";

  let aide = "";
  if (triees.length === 0) aide = c.parent ? TEXTES.aucuneSousClasse : TEXTES.listeVideAide;

  return `
    <label class="champ">${label}
      <select data-choix="${champ}">
        <option value="" ${!entree && !autre && !horsListe ? "selected" : ""}>${TEXTES.choisir}</option>
        ${options}
        ${optionHorsListe}
        ${c.autre ? `<option value="${VALEUR_AUTRE}" ${autre ? "selected" : ""}>${TEXTES.autre}</option>` : ""}
      </select>
      ${autre ? `<input type="text" data-champ="${champ}" placeholder="${TEXTES.saisieLibre}" value="${echapper(estVide(valeur) ? "" : valeur)}">` : ""}
      ${aide ? `<span class="aide">${aide}</span>` : ""}
    </label>
  `;
}

// Bloc identité, version ÉDITION.
function identiteEdition(perso) {
  return `
    ${champTexte(perso, "nom", TEXTES.nom)}
    ${CHAMPS_LISTE.map((c) => champChoix(perso, c)).join("")}
    <label class="champ">${TEXTES.niveau}
      <input type="number" inputmode="numeric" min="1" max="10" data-champ="niveau" value="${perso.niveau}">
      ${perso.cree ? "" : `<span class="aide">${TEXTES.aideNiveauCreation}</span>`}
    </label>
  `;
}

// Une ligne de réglage générique : −, valeur, +.
// action = quel "case" du switch traitera le clic ; cle = quoi modifier.
function ligneReglage(action, cle, label, valeurAffichee) {
  return `
    <div class="ressource">
      <span class="label">${label}</span>
      <button data-action="${action}" data-cle="${cle}" data-delta="-1">−</button>
      <span class="valeur">${valeurAffichee}</span>
      <button data-action="${action}" data-cle="${cle}" data-delta="1">+</button>
    </div>
  `;
}

// "+2" sans modificateur ; "+2 (+1)" = base, puis TOTAL entre parenthèses
// (choix d'Enguy : le total est la valeur à utiliser pour le jet).
function texteCarac(c) {
  if (c.modif === 0) return signe(c.base);
  return `${signe(c.base)} <span class="${c.modif > 0 ? "buff" : "debuff"}">(${signe(c.base + c.modif)})</span>`;
}

// Mode jeu : chaque carac est un bouton. Le toucher ouvre (ou referme) son
// réglage de modificateur, juste en dessous.
function caracsJeu(perso) {
  // Grille de 3 × 2 cases compactes (label en petit, valeur dessous).
  // Le réglage du modificateur s'affiche SOUS la grille (au milieu d'une
  // grille, il casserait l'alignement des cases).
  const lignes = CARACS.map(([cle, label]) => {
    const c = perso.caracs[cle];
    const ouverte = caracOuverte === cle;
    return `
      <button class="case-carac ${ouverte ? "ouverte" : ""}" data-action="ouvrir-carac" data-cle="${cle}">
        <span class="label-carac">${label}</span>
        <span class="valeur">${texteCarac(c)}</span>
      </button>
    `;
  }).join("");
  const ouverte = CARACS.find(([cle]) => cle === caracOuverte);
  const reglage = ouverte
    ? ligneReglage("modif", ouverte[0], TEXTES.modifDe(ouverte[1]), signe(perso.caracs[ouverte[0]].modif))
    : "";

  // .some : au moins une carac a un modificateur ?
  const aDesModifs = CARACS.some(([cle]) => perso.caracs[cle].modif !== 0);
  return `
    <div class="cases compactes">${lignes}</div>
    ${reglage}
    ${aDesModifs ? `<button class="retour plein" data-action="retirer-modifs">${TEXTES.retirerModifs}</button>` : ""}
  `;
}


function caracsEdition(perso) {
  return CARACS.map(([cle, label]) =>
    ligneReglage("carac", cle, label, signe(perso.caracs[cle].base))
  ).join("");
}

function ressourcesLecture(perso) {
  return `
    ${ligneRessource("pv", TEXTES.hp, perso.ressources.pv)}
    ${ligneRessource("stress", TEXTES.stress, perso.ressources.stress)}
    ${ligneRessource("espoir", TEXTES.hope, perso.ressources.espoir)}
  `;
}

// En édition, on règle le MAX de chaque ressource (= "limites configurables").
function ressourcesEdition(perso) {
  return RESSOURCES.map(([cle, label]) =>
    ligneReglage("max", cle, TEXTES.max(label), perso.ressources[cle].max)
  ).join("");
}

// Défense, version ÉDITION : 4 champs nombre (plus rapide que des −/+
// pour aller jusqu'à 15 ou 20). Vide = null = pas encore saisi.
// data-defense = quelle valeur ce champ modifie (comme data-champ).
function defenseEdition(perso) {
  return CHAMPS_DEFENSE.map((c) => {
    const v = valeurDefense(perso, c.cle);
    return `
      <label class="champ">${c.label}
        <input type="number" inputmode="numeric" min="${c.min}" max="${c.max}"
          data-defense="${c.cle}" value="${v === null ? "" : v}">
      </label>`;
  }).join("");
}

// Compétence : des ronds pleins / vides (comme la fiche papier) + le nombre.
// "●".repeat(3) = "●●●". aria-hidden : le lecteur d'écran lit juste le nombre.
function competenceLecture(perso) {
  const n = perso.competence;
  return `
    <div class="ligne-valeur">
      <span>${TEXTES.competence} <span class="ronds" aria-hidden="true">${"●".repeat(n)}${"○".repeat(Math.max(0, BORNES.competence.max - n))}</span></span>
      <span class="secondaire">${TEXTES.competenceValeur(n)}</span>
    </div>`;
}

function experiencesLecture(perso) {
  if (perso.experiences.length === 0) return `<p class="aide">${TEXTES.aucuneExperience}</p>`;
  return perso.experiences.map((x) => `
    <div class="ligne-valeur"><span>${echapper(x.nom)}</span><strong>${signe(x.bonus)}</strong></div>
  `).join("");
}

// Création : juste les noms (le bonus de départ est fixe).
// data-exp = l'index de l'expérience dans le tableau.
function experiencesCreation(perso) {
  return `<p class="aide">${TEXTES.aideExperiences}</p>` + perso.experiences.map((x, i) => `
    <label class="champ">${TEXTES.experienceN(i + 1)} (${signe(x.bonus)})
      <input type="text" data-exp="${i}" placeholder="${TEXTES.exempleExperience}" value="${echapper(x.nom)}">
    </label>
  `).join("");
}

// Correction MJ : nom, bonus −/+, ✕, et un bouton d'ajout.
function experiencesEdition(perso) {
  return perso.experiences.map((x, i) => `
    <div class="capacite-edition">
      <div class="barre">
        <span class="label-capacite">${TEXTES.experienceN(i + 1)}</span>
        <button class="retirer-capacite" data-action="retirer-experience" data-index="${i}">✕</button>
      </div>
      <label class="champ">${TEXTES.nom}
        <input type="text" data-exp="${i}" placeholder="${TEXTES.exempleExperience}" value="${echapper(x.nom)}">
      </label>
      ${ligneReglage("bonus-experience", i, TEXTES.bonus, signe(x.bonus))}
    </div>
  `).join("") + `<button class="petit-ajout" data-action="ajouter-experience">${TEXTES.ajouterExperience}</button>`;
}

// Cartes de domaine, version ÉDITION (correction MJ) : la liste avec ✕, et un
// menu pour en ajouter. Le MJ est libre : tous les domaines, tous les niveaux.
// <optgroup> = un titre de groupe dans le menu déroulant.
function cartesEdition(perso) {
  const lignes = cartesDuPerso(perso).map((c) => `
    <li class="entree">
      <span><span class="secondaire">${TEXTES.niv(c.niveau)} · </span>${echapper(nomEntree(c))}</span>
      <button data-action="mj-retirer-carte" data-id="${c.id}" aria-label="${echapper(TEXTES.retirerCarte(nomEntree(c)))}">✕</button>
    </li>`).join("");
  const groupes = trier(listes.domaines).map((d) => {
    const options = trierCartes(listes.cartes.filter((c) => c.domaine === d.id && !perso.cartes.includes(c.id)))
      .map((c) => `<option value="${c.id}">${TEXTES.niv(c.niveau)} · ${echapper(nomEntree(c))}</option>`).join("");
    return options ? `<optgroup label="${echapper(nomEntree(d))}">${options}</optgroup>` : "";
  }).join("");
  return `
    <ul class="entrees">${lignes || `<li class="vide">${TEXTES.aucuneCarte}</li>`}</ul>
    ${groupes ? `
      <label class="champ">${TEXTES.ajouterUneCarte}
        <select data-ajout-carte><option value="">${TEXTES.choisir}</option>${groupes}</select>
      </label>` : ""}
  `;
}

// Écran TABLE : son nom, qui y est, qui n'y est pas.
// Un brouillon ne peut pas y entrer (sa fiche n'est pas finie).
function afficherTable() {
  const dedans = persosDeLaTable();
  const dehors = personnages.filter((p) => p.cree && !dedans.includes(p));
  const ligne = (p, action, label) => `
    <li class="entree">
      <span>${echapper(nomAffiche(p))} <span class="secondaire">· ${TEXTES.niv(p.niveau)}</span></span>
      <button class="puce" data-action="${action}" data-id="${p.id}" aria-label="${label} ${echapper(nomAffiche(p))}">${label}</button>
    </li>`;
  const bloc = (persos, action, label) =>
    `<ul class="entrees">${persos.map((p) => ligne(p, action, label)).join("") || `<li class="vide">${TEXTES.personne}</li>`}</ul>`;
  return `
    <button class="retour" data-action="retour">${TEXTES.retour}</button>
    <h2>${TEXTES.titreGestionTable}</h2>
    <article class="fiche">
      <label class="champ">${TEXTES.nomTable}
        <input type="text" data-nom-table value="${echapper(tableActive.nom)}">
      </label>
      <h3>${TEXTES.aTable(dedans.length)}</h3>
      ${bloc(dedans, "retirer-table", TEXTES.retirerTable)}
      <h3>${TEXTES.horsTable(dehors.length)}</h3>
      ${bloc(dehors, "ajouter-table", TEXTES.ajouterTable)}
      <p class="aide">${TEXTES.aideTable}</p>
      <button class="retour plein" data-action="envoyer-table">${TEXTES.envoyerTable}</button>
      <p class="aide">${TEXTES.aideEnvoyerTable}</p>
    </article>
  `;
}

// Écran FICHE : chaque bloc en lecture ou en édition selon modeEdition.
function afficherPersonnage(perso) {
  // Brouillon → écran de création (tout est éditable, sans passer par ✎).
  if (!perso.cree) return afficherCreation(perso);

  return `
    <div class="barre">
      ${modeEdition
        ? `<button class="retour" data-action="annuler">${TEXTES.annuler}</button>`
        : `<button class="retour" data-action="retour">${TEXTES.retour}</button>`}
      <button class="retour" data-action="editer">${modeEdition ? TEXTES.termine : TEXTES.correctionMj}</button>
    </div>
    ${modeEdition ? `
      <article class="fiche fiche-perso">
        ${identiteEdition(perso)}
        ${ligneReglage("rang-sous-classe", "rang", TEXTES.rangSousClasse, TEXTES.rangsSousClasse[perso.rangSousClasse - 1])}
        <h3>${TEXTES.titreCartes}</h3>
        ${cartesEdition(perso)}
        <h3>${TEXTES.caracteristiques}</h3>
        ${caracsEdition(perso)}
        <h3>${TEXTES.ressources}</h3>
        ${ressourcesEdition(perso)}
        <h3>${TEXTES.defense}</h3>
        ${defenseEdition(perso)}
        <h3>${TEXTES.competence}</h3>
        ${ligneReglage("competence", "competence", TEXTES.competence, perso.competence)}
        <h3>${TEXTES.experiences}</h3>
        ${experiencesEdition(perso)}
      </article>
    ` : afficherDeck(perso)}
    ${modeEdition && derniereMontee(perso) ? `<button class="ajouter" data-action="annuler-montee">${TEXTES.annulerMontee(perso.niveau)}</button>` : ""}
    ${modeEdition ? `<button class="ajouter" data-action="dupliquer">${TEXTES.dupliquer}</button>` : ""}
    ${modeEdition ? `<button class="supprimer" data-action="supprimer">${TEXTES.supprimer}</button>` : ""}
  `;
}

// Toutes les capacités d'un perso, rassemblées depuis ses entrées de listes,
// dans l'ordre de CHAMPS_LISTE (classe, sous-classe, ascendance, communauté).
// Le perso ne STOCKE aucune capacité : on les retrouve via ses ids à chaque
// affichage → corriger une capacité dans ☰ Listes corrige tous les persos.
// flatMap = map, puis aplatit : [[a, b], [c]] → [a, b, c].
// Les cartes de domaine passent EN PREMIER (choix d'Enguy : fiche → domaine →
// classe → sous-classe → ascendance → communauté).
function capacitesDuPerso(perso) {
  const deDomaine = cartesActives(perso).map((c) => {
    const domaine = trouverEntree("domaines", c.domaine);
    return {
      couleurs: domaine ? [couleurSure(domaine.couleur)] : [],
      champ: "carte",
      type: domaine ? nomEntree(domaine) : "?",
      origine: labelType(c.type),
      infos: `${TEXTES.niv(c.niveau)} · ${TEXTES.rappelCourt(c.rappel)}`,
      nom: nomEntree(c),
      texte: c.texte,
    };
  });
  const autres = CHAMPS_LISTE.flatMap((c) => {
    const e = trouverEntree(c.liste, perso[c.champ]);
    if (!e) return [];   // pas choisi, texte libre ou entrée retirée
    // Couleurs du dégradé : celles des domaines de la classe du perso,
    // pour ses capacités de classe ET de sous-classe.
    const couleurs = c.champ === "classe" || c.champ === "sousClasse"
      ? couleursClasse(trouverEntree("classes", perso.classe))
      : [];
    // Sous-classe : seulement les rangs atteints (Base, Spécialisation, Maîtrise).
    const capacites = c.champ === "sousClasse"
      ? e.capacites.filter((cap) => cap.rang <= perso.rangSousClasse)
      : e.capacites;
    return capacites.map((cap) => ({
      couleurs: couleurs,
      champ: c.champ,         // "classe", "sousClasse"... (pour la couleur)
      type: c.label,          // "Classe", "Ascendance"...
      origine: nomEntree(e)   // "Gardien", "Orc"...
        + (cap.rang > 1 ? ` · ${TEXTES.rangsSousClasse[cap.rang - 1]}` : ""),
      nom: cap.nom,
      texte: cap.texte,
    }));
  });
  return [...deDomaine, ...autres];
}

// Les 2 couleurs du dégradé, passées au CSS par des variables --d1/--d2
// (comme des paramètres d'une Material Instance). 1 seul domaine →
// même couleur des deux côtés ; aucun → le CSS garde ses valeurs par défaut.
function styleDomaines(couleurs) {
  if (couleurs.length === 0) return "";
  const d1 = couleurs[0];
  const d2 = couleurs[1] || couleurs[0];
  return `style="--d1:${d1}; --d2:${d2}"`;
}

// LE DECK (mode jeu) : la FICHE est la 1re carte, tout à gauche ; les
// capacités suivent. On glisse au doigt de carte en carte.
// Le défilement est géré par le NAVIGATEUR (CSS scroll-snap : la carte se
// "cale" toute seule). Le JS ne fait que les boutons ◀ ▶ et le compteur.
// La correction MJ et la création restent HORS deck (écran plein).
// data-type = le type de la carte (classe, sousClasse...) → couleur en CSS.
function afficherDeck(perso) {
  const caps = capacitesDuPerso(perso);
  const carteFiche = `
    <article class="fiche fiche-perso carte-deck">
      ${identiteLecture(perso)}
      ${ligneSeuils(perso)}
      ${blocDefense(perso)}
      <h3>${TEXTES.caracteristiques}</h3>
      ${caracsJeu(perso)}
      <h3>${TEXTES.ressources}</h3>
      ${ressourcesLecture(perso)}
      <button class="retour plein" data-action="ouvrir-repos">${TEXTES.boutonRepos}</button>
      ${competenceLecture(perso)}
      <h3>${TEXTES.experiences}</h3>
      ${experiencesLecture(perso)}
      ${perso.cartes.length > 0 ? `<button class="retour plein" data-action="gerer-cartes">${TEXTES.resumeCartes(cartesActives(perso).length, ACTIVES_MAX, cartesAuCoffre(perso).length)}</button>` : ""}
      ${perso.niveau < BORNES.niveau.max ? `<button class="retour plein" data-action="ouvrir-montee">${TEXTES.monter(perso.niveau + 1)}</button>` : ""}
      <button class="retour plein" data-action="envoyer-perso">${TEXTES.envoyerPerso}</button>
      ${caps.length === 0 ? `<p class="aide">${TEXTES.aucuneCapacite}</p>` : ""}
    </article>
  `;
  const cartes = caps.map((c) => `
    <div class="carte-deck carte-capacite" data-type="${c.champ}" ${styleDomaines(c.couleurs)}>
      <div class="corps-capacite">
        <strong>${echapper(c.nom)}</strong>
        ${c.infos ? `<span class="infos-carte">${c.infos}</span>` : ""}
        <p>${echapper(c.texte)}</p>
      </div>
      <span class="type-capacite">${echapper(c.type)} · ${echapper(c.origine)}</span>
    </div>
  `).join("");
  // La barre de navigation est AU-DESSUS (la fiche est longue : en bas,
  // elle serait loin) et "collante" (sticky) quand on fait défiler la page.
  return `
    <div class="nav-deck" id="nav-deck">
      <button data-action="deck-precedente" aria-label="${TEXTES.precedente}">◀</button>
      <span id="compteur-deck">${TEXTES.ongletFiche}</span>
      <button data-action="deck-suivante" aria-label="${TEXTES.suivante}">▶</button>
    </div>
    <div class="deck" id="deck">${carteFiche}${cartes}</div>
  `;
}

// Distance (en pixels) entre le début de deux cartes = largeur + espace.
// offsetLeft = position d'un élément dans son parent (le deck est en
// position: relative, donc c'est lui le repère).
function pasDeck(deck) {
  const cartes = deck.children;
  return cartes.length > 1 ? cartes[1].offsetLeft - cartes[0].offsetLeft : 1;
}

// Met à jour le compteur et les boutons SANS tout redessiner
// (on modifie juste 3 éléments : bien plus léger que rendre()).
// force = l'index voulu (boutons) ; sinon on le déduit de la position
// actuelle (glissé au doigt). Pendant l'animation d'un bouton, la position
// est encore l'ancienne : d'où ce paramètre, pour ne pas revenir en arrière.
function majDeck(force) {
  const deck = document.getElementById("deck");
  if (!deck) return;
  const n = deck.children.length;
  const avant = indexDeck;
  // Math.round = la carte la plus proche de la position actuelle.
  indexDeck = force !== undefined ? force : borner(Math.round(deck.scrollLeft / pasDeck(deck)), 0, n - 1);
  // Carte 0 = "Fiche" ; ensuite "Capacité 2 / 5" (la fiche ne compte pas).
  document.getElementById("compteur-deck").textContent =
    indexDeck === 0 ? TEXTES.ongletFiche : TEXTES.compteurCapacite(indexDeck, n - 1);
  document.querySelector('[data-action="deck-precedente"]').disabled = indexDeck === 0;
  document.querySelector('[data-action="deck-suivante"]').disabled = indexDeck === n - 1;
  if (indexDeck !== avant) remonterAuDeck();
}

// La fiche est longue, une capacité courte : si on a fait défiler la page
// vers le bas puis changé de carte, on se retrouverait face à du vide.
// On remonte donc en haut du deck (juste sous la barre collante).
// getBoundingClientRect().top = position de l'élément par rapport au HAUT
// DE L'ÉCRAN (négatif = il a disparu au-dessus).
function remonterAuDeck() {
  const deck = document.getElementById("deck");
  const nav = document.getElementById("nav-deck");
  const ecart = deck.getBoundingClientRect().top - nav.offsetHeight;
  if (ecart < 0) window.scrollBy({ top: ecart, behavior: "smooth" });
}

// Va à la carte i. smooth = animation ; sinon saut immédiat.
function allerCarte(i, smooth) {
  const deck = document.getElementById("deck");
  if (!deck) return;
  const n = deck.children.length;
  const cible = borner(i, 0, n - 1);
  if (smooth) {
    cibleDeck = cible;
    // Filet : si l'animation est interrompue (doigt), on lève le verrou.
    // clearTimeout annule la minuterie précédente (taps rapides).
    clearTimeout(minuterieDeck);
    minuterieDeck = setTimeout(() => { cibleDeck = null; majDeck(); }, 700);
  }
  deck.scrollTo({ left: cible * pasDeck(deck), behavior: smooth ? "smooth" : "auto" });
  majDeck(cible);
}

// Écran CRÉATION : les mêmes blocs d'édition que la correction MJ
// (on réutilise identiteEdition, caracsEdition, ressourcesEdition),
// + un bouton pour valider. Un seul code pour les deux usages.
// Création : la réserve de jetons + une case par carac.
function caracsCreation(perso) {
  const restant = reserve(perso);
  // Les doublons (+1, +1) sont identiques : on n'allume que le PREMIER
  // jeton qui a la valeur sélectionnée.
  const iChoisi = restant.indexOf(jetonSelectionne);
  const jetons = restant.map((v, i) =>
    `<button class="jeton ${i === iChoisi ? "choisi" : ""}" data-action="jeton" data-valeur="${v}">${signe(v)}</button>`
  ).join("");

  const cases = CARACS.map(([cle, label]) => {
    const v = perso.caracs[cle].base;
    return `
      <button class="case-carac ${v === null ? "vide" : ""}" data-action="poser" data-cle="${cle}">
        <span>${label}</span>
        <span class="valeur">${v === null ? "—" : signe(v)}</span>
      </button>`;
  }).join("");

  return `
    <p class="aide">${TEXTES.aideJetons}</p>
    <div class="reserve">
      <span class="label">${TEXTES.reserve}</span>
      ${jetons || `<span>${TEXTES.toutPlace}</span>`}
    </div>
    <div class="cases ${jetonSelectionne !== null ? "en-attente" : ""}">${cases}</div>
  `;
}

// Création : les cartes proposées, à toucher pour choisir. Une carte est un
// gros bouton : allumée si choisie, désactivée quand on a déjà le compte.
// aria-pressed = "bouton enfoncé" ; le CSS s'en sert aussi pour l'allumer.
function cartesCreation(perso) {
  const max = CARTES_CREATION.nombre;
  const choisies = cartesChoisies(perso);
  const titre = `<h3>${TEXTES.cartesDomaine(choisies.length, max)}</h3>`;
  const aide = (texte) => `${titre}<p class="aide">${texte}</p>`;

  const classe = trouverEntree("classes", perso.classe);
  if (!classe) return aide(TEXTES.choisirClasseDabord);
  if (couleursClasse(classe).length === 0) return aide(TEXTES.classeSansDomaine);

  const proposees = cartesProposees(perso);
  const complet = choisies.length >= max;
  const boutons = proposees.map((c) => {
    const choisie = choisies.includes(c.id);
    const domaine = trouverEntree("domaines", c.domaine);
    return `
      <button class="choix-carte" data-action="choisir-carte" data-id="${c.id}"
        style="--d1:${couleurSure(domaine.couleur)}" aria-pressed="${choisie}" ${complet && !choisie ? "disabled" : ""}>
        <strong>${choisie ? "✓ " : ""}${echapper(nomEntree(c))}</strong>
        <span class="secondaire">${echapper(nomEntree(domaine))} · ${labelType(c.type)} · ${TEXTES.rappelCourt(c.rappel)}</span>
        ${c.texte ? `<span class="texte-carte">${echapper(c.texte)}</span>` : ""}
      </button>`;
  }).join("");

  return aide(proposees.length < max ? TEXTES.pasAssezDeCartes(proposees.length, max) : TEXTES.aideCartes(max))
    + `<div class="choix-cartes">${boutons}</div>`;
}

function afficherCreation(perso) {
  return `
    <button class="retour" data-action="retour">${TEXTES.retour}</button>
    <h2>${TEXTES.titreCreation}</h2>
    <article class="fiche fiche-perso">
      ${identiteEdition(perso)}

      ${cartesCreation(perso)}

      <h3>${TEXTES.experiences}</h3>
      ${experiencesCreation(perso)}

      <h3>${TEXTES.caracteristiques}</h3>
      ${caracsCreation(perso)}

      <h3>${TEXTES.ressources}</h3>
      ${ressourcesEdition(perso)}

      <h3>${TEXTES.defense}</h3>
      ${defenseEdition(perso)}
    </article>
    <button class="ajouter" data-action="valider">${TEXTES.creer}</button>
    <button class="supprimer" data-action="supprimer">${TEXTES.supprimer}</button>
  `;
}

// Une ligne de ressource : bouton −, valeur, bouton +.
// Les attributs data-... sont des "étiquettes" lues au moment du clic.
function ligneRessource(cle, label, res) {
  return `
    <div class="ressource">
      <span class="label">${label}</span>
      <button data-action="ressource" data-ressource="${cle}" data-delta="-1">−</button>
      <span class="valeur">${res.actuel} / ${res.max}</span>
      <button data-action="ressource" data-ressource="${cle}" data-delta="1">+</button>
    </div>
  `;
}

// --- 3. LA LOGIQUE : modifier la donnée ---------------------
function modifierRessource(perso, cle, delta) {
  const res = perso.ressources[cle]; // [cle] = accès par nom variable, ex. ressources["pv"]
  res.actuel = borner(res.actuel + delta, 0, res.max); // Clamp 0 → max
  sauvegarder();
}

// Toucher le bouclier n° i (0 = le 1er) :
//   - c'est le dernier plein → on le vide (on "décoche") ;
//   - sinon → on remplit jusqu'à lui.
// Comme une jauge qu'on règle au doigt : un seul tap, pas de −/+.
function toucherBouclier(perso, i) {
  const a = perso.defense.armure;
  a.actuel = a.actuel === i + 1 ? i : i + 1;
  sauvegarder();
}

function modifierCarac(perso, cle, delta) {
  // Correction MJ : on règle la BASE (le modificateur temporaire ne bouge pas).
  const c = perso.caracs[cle];
  c.base = borner(c.base + delta, BORNES.carac.min, BORNES.carac.max);
  sauvegarder();
}

function modifierModif(perso, cle, delta) {
  const c = perso.caracs[cle];
  c.modif = borner(c.modif + delta, BORNES.modif.min, BORNES.modif.max);
  sauvegarder();
}

function retirerModifs(perso) {
  CARACS.forEach(([cle]) => { perso.caracs[cle].modif = 0; });
  sauvegarder();
}

function modifierMax(perso, cle, delta) {
  const res = perso.ressources[cle];
  res.max = borner(res.max + delta, BORNES.maxRessource.min, BORNES.maxRessource.max);
  // PIÈGE : si le max descend sous la valeur actuelle (6/6 → max 5),
  // on aurait 6/5. On ramène donc l'actuel sous le nouveau max.
  res.actuel = Math.min(res.actuel, res.max);
  sauvegarder();
}

// --- 3a. LA MONTÉE DE NIVEAU (V0.7) --------------------------
// Règles vérifiées dans le SRD 2.0 et sur la fiche officielle :
//   1. gains de palier aux niveaux 2, 5 et 8 ;
//   2. deux améliorations (cases limitées par palier) ;
//   3. seuils de dégâts +1 ;
//   4. une carte de domaine (niveau ≤ perso) + un échange facultatif.
// Le multiclassage n'est pas géré (choix d'Enguy).

// Les paliers : [numéro, niveau min, niveau max].
const PALIERS = [[2, 2, 4], [3, 5, 7], [4, 8, 10]];

// Les améliorations = une petite Data Table. Ajouter une ligne ici suffit
// à l'afficher ; seuls ses EFFETS sont écrits plus bas (appliquerMontee).
//   cases = combien de fois par palier   cout = nombre de choix utilisés
//   depuis = premier palier qui la propose
const AMELIORATIONS = [
  { type: "caracs", label: () => TEXTES.amCaracs, cases: 3, cout: 1, depuis: 2 },
  { type: "pv", label: () => TEXTES.amPv, cases: 2, cout: 1, depuis: 2 },
  { type: "stress", label: () => TEXTES.amStress, cases: 2, cout: 1, depuis: 2 },
  { type: "experiences", label: () => TEXTES.amExperiences, cases: 1, cout: 1, depuis: 2 },
  { type: "carte", label: (max) => TEXTES.amCarte(max), cases: 1, cout: 1, depuis: 2 },
  { type: "evasion", label: () => TEXTES.amEvasion, cases: 1, cout: 1, depuis: 2 },
  { type: "sousClasse", label: () => TEXTES.amSousClasse, cases: 1, cout: 1, depuis: 3 },
  { type: "competence", label: () => TEXTES.amCompetence, cases: 1, cout: 2, depuis: 3 },
];
const CHOIX_PAR_NIVEAU = 2;
const EMPLACEMENTS_MAX = 12;      // PV et Stress (vérifié SRD)
const PLUS_TARD = "__plus-tard__";

function palierDuNiveau(n) {
  const p = PALIERS.find(([, min, max]) => n >= min && n <= max);
  return p ? p[0] : 1;
}
function niveauMaxPalier(palier) {
  return PALIERS.find(([p]) => p === palier)[2];
}
// Ce niveau ouvre-t-il un palier ? (2, 5, 8)
function ouvrePalier(n) {
  return PALIERS.some(([, min]) => min === n);
}

// L'HISTORIQUE : perso.montees = [{ niveau, ameliorations, avant }].
// Les cases cochées et les caracs marquées ne sont PAS stockées : on les
// RECALCULE depuis l'historique (une seule source de vérité, comme reserve()).
// Le filtre sur le niveau : si le MJ a baissé le niveau à la main, les
// montées au-dessus ne comptent plus.
function monteesComptees(perso) {
  return perso.montees.filter((m) => m.niveau < montee.niveau);
}
function casesPrises(perso, palier, type) {
  return monteesComptees(perso)
    .flatMap((m) => m.ameliorations)
    .filter((a) => a.palier === palier && a.type === type).length;
}
// Caracs déjà augmentées dans le palier EN COURS (effacées au palier suivant).
function caracsMarquees(perso) {
  return monteesComptees(perso)
    .filter((m) => palierDuNiveau(m.niveau) === palierDuNiveau(montee.niveau))
    .flatMap((m) => m.ameliorations)
    .flatMap((a) => a.caracs || []);
}

function ouvrirMontee(perso) {
  montee = {
    niveau: perso.niveau + 1,
    experience: "",   // nom de la nouvelle expérience (niveaux 2, 5, 8)
    choix: [],        // [{ palier, type, caracs: [], experiences: [], carte: "" }]
    carte: "",        // la carte du niveau (id, ou PLUS_TARD)
    rendue: "",       // échange : carte rendue…
    prise: "",        // …et carte prise à la place
  };
}

function monteeCommencee() {
  return montee.experience.trim() !== "" || montee.choix.length > 0
    || montee.carte !== "" || montee.rendue !== "";
}

// Combien de choix sont déjà utilisés ? reduce = une boucle qui accumule
// un total (= ForEach + variable "somme").
function choixUtilises() {
  return montee.choix.reduce((somme, c) => somme + infoAmelioration(c.type).cout, 0);
}
function infoAmelioration(type) {
  return AMELIORATIONS.find((a) => a.type === type);
}
function nbChoisis(type, palier) {
  return montee.choix.filter((c) => c.type === type && (palier === undefined || c.palier === palier)).length;
}

// Les expériences disponibles : les siennes + celle gagnée maintenant (les
// gains de palier passent AVANT les améliorations, donc elle compte).
function experiencesMontee(perso) {
  const siennes = perso.experiences.map((x) => x.nom);
  return ouvrePalier(montee.niveau) ? [...siennes, montee.experience.trim() || TEXTES.nouvelleSansNom] : siennes;
}

// Les cartes qu'on peut prendre : domaines de la classe, niveau limité, pas
// déjà possédées ni choisies ailleurs sur cet écran (sauf = la valeur du
// menu qu'on est en train de remplir : elle doit rester dans SA liste).
function cartesPrenables(perso, niveauMax, sauf) {
  const classe = trouverEntree("classes", perso.classe);
  if (!classe) return [];
  const ailleurs = [montee.carte, montee.prise, ...montee.choix.map((c) => c.carte)].filter((id) => id && id !== sauf);
  return trierCartes(listes.cartes.filter((c) =>
    classe.domaines.includes(c.domaine)
    && c.niveau <= niveauMax
    && !perso.cartes.includes(c.id)
    && !ailleurs.includes(c.id)));
}

// Pourquoi ne peut-on pas prendre cette amélioration ? "" = on peut.
function raisonRefus(perso, palier, a) {
  if (casesPrises(perso, palier, a.type) + nbChoisis(a.type, palier) >= a.cases) return TEXTES.raisonCases;
  const n = nbChoisis(a.type);   // déjà pris dans CETTE montée, tous paliers
  switch (a.type) {
    case "caracs":
      // Chaque prise réserve 2 caracs non marquées.
      if (CARACS.length - caracsMarquees(perso).length - 2 * n < 2) return TEXTES.raisonCaracs;
      break;
    case "pv":
    case "stress":
      if (perso.ressources[a.type].max + n >= EMPLACEMENTS_MAX) return TEXTES.raisonMax;
      break;
    case "experiences":
      if (experiencesMontee(perso).length < 2) return TEXTES.raisonExperiences;
      break;
    case "carte":
      if (cartesPrenables(perso, Math.min(montee.niveau, niveauMaxPalier(palier))).length === 0) return TEXTES.raisonCartes;
      break;
    case "evasion":
      if (perso.defense.evasion === null) return TEXTES.raisonEvasion;
      break;
    case "sousClasse":
      if (perso.rangSousClasse + n >= 3) return TEXTES.raisonMax;
      break;
    case "competence":
      if (competenceApresPalier(perso) + n >= BORNES.competence.max) return TEXTES.raisonMax;
      break;
  }
  if (choixUtilises() + a.cout > CHOIX_PAR_NIVEAU) {
    // Compte déjà atteint : grisé sans explication (le compteur le dit).
    return choixUtilises() < CHOIX_PAR_NIVEAU ? TEXTES.raisonDeuxChoix : " ";
  }
  return "";
}

function competenceApresPalier(perso) {
  return Math.min(BORNES.competence.max, perso.competence + (ouvrePalier(montee.niveau) ? 1 : 0));
}

function choisirAmelioration(perso, palier, type) {
  if (raisonRefus(perso, palier, infoAmelioration(type)) !== "") return;
  montee.choix.push({ palier: palier, type: type, caracs: [], experiences: [], carte: "" });
}

// Toucher une carac / une expérience dans le détail d'un choix (2 max).
function basculerDetail(index, valeur) {
  const c = montee.choix[index];
  const liste = c.type === "caracs" ? c.caracs : c.experiences;
  // Une carac est une clé ("agility"), une expérience un index (nombre).
  const v = c.type === "caracs" ? valeur : Number(valeur);
  const i = liste.indexOf(v);
  if (i !== -1) liste.splice(i, 1);
  else if (liste.length < 2) liste.push(v);
}

// Un menu de carte a changé. role = "carte", "rendue", "prise" ou "choix".
function choisirCarteMontee(role, index, valeur) {
  if (role === "choix") {
    montee.choix[Number(index)].carte = valeur;
    return;
  }
  montee[role] = valeur;
  if (role === "rendue") montee.prise = "";   // le niveau max de l'échange a changé
}

function manquantsMontee(perso) {
  const manquants = [];
  if (ouvrePalier(montee.niveau) && !montee.experience.trim()) manquants.push(TEXTES.manqueExperience);
  if (choixUtilises() !== CHOIX_PAR_NIVEAU) {
    manquants.push(TEXTES.manqueAmeliorations(choixUtilises(), CHOIX_PAR_NIVEAU));
  }
  montee.choix.forEach((c) => {
    const complet = c.type === "caracs" ? c.caracs.length === 2
      : c.type === "experiences" ? c.experiences.length === 2
      : c.type === "carte" ? c.carte !== ""
      : true;
    if (!complet) manquants.push(TEXTES.manqueDetail(infoAmelioration(c.type).label(niveauMaxPalier(c.palier))));
  });
  if (montee.carte === "") manquants.push(TEXTES.manqueCarte);
  if (montee.rendue !== "" && montee.prise === "") manquants.push(TEXTES.manqueEchange);
  return manquants;
}

// Une "photo" de tout ce que la montée peut changer, pour l'annuler plus tard.
// (Pas les PV/Stress actuels ni les modificateurs : eux bougent en jeu.)
function photoAvantMontee(perso) {
  const bases = {};
  CARACS.forEach(([cle]) => { bases[cle] = perso.caracs[cle].base; });
  return structuredClone({
    niveau: perso.niveau,
    bases: bases,
    pvMax: perso.ressources.pv.max,
    stressMax: perso.ressources.stress.max,
    evasion: perso.defense.evasion,
    seuilMajeur: perso.defense.seuilMajeur,
    seuilGrave: perso.defense.seuilGrave,
    experiences: perso.experiences,
    competence: perso.competence,
    cartes: perso.cartes,
    coffre: perso.coffre,
    rangSousClasse: perso.rangSousClasse,
  });
}

// APPLIQUER : le seul endroit où la montée modifie le perso.
function appliquerMontee(perso) {
  const avant = photoAvantMontee(perso);

  // 1. Gains de palier
  if (ouvrePalier(montee.niveau)) {
    perso.experiences.push({ nom: montee.experience.trim(), bonus: 2 });
    perso.competence = competenceApresPalier(perso);
  }

  // 2. Améliorations
  montee.choix.forEach((c) => {
    switch (c.type) {
      case "caracs":
        c.caracs.forEach((cle) => { perso.caracs[cle].base += 1; });
        break;
      case "pv":
        // PV actuel = PV restants : le nouvel emplacement arrive vide de dégâts.
        perso.ressources.pv.max += 1;
        perso.ressources.pv.actuel += 1;
        break;
      case "stress":
        perso.ressources.stress.max += 1;   // actuel = Stress marqué : ne bouge pas
        break;
      case "experiences":
        c.experiences.forEach((i) => { perso.experiences[i].bonus += 1; });
        break;
      case "carte":
        ajouterCartePerso(perso, c.carte);
        break;
      case "evasion":
        perso.defense.evasion += 1;
        break;
      case "sousClasse":
        perso.rangSousClasse += 1;
        break;
      case "competence":
        perso.competence += 1;
        break;
    }
  });

  // 3. Seuils de dégâts (null = pas saisi → on n'invente rien)
  const d = perso.defense;
  if (d.seuilMajeur !== null) d.seuilMajeur += 1;
  if (d.seuilGrave !== null) d.seuilGrave += 1;

  // 4. Carte du niveau, puis échange. La carte prise garde la place de
  // l'ancienne (active ou au coffre).
  if (montee.carte !== PLUS_TARD) ajouterCartePerso(perso, montee.carte);
  if (montee.rendue) {
    const remplacer = (id) => (id === montee.rendue ? montee.prise : id);
    perso.cartes = perso.cartes.map(remplacer);
    perso.coffre = perso.coffre.map(remplacer);
  }

  perso.niveau = montee.niveau;
  // Historique : on ne garde que l'utile. Les montées "au-dessus" (niveau
  // baissé à la main puis remonté) sont remplacées par celle-ci.
  perso.montees = [...monteesComptees(perso), {
    niveau: montee.niveau,
    ameliorations: montee.choix.map((c) => ({
      palier: c.palier,
      type: c.type,
      ...(c.type === "caracs" ? { caracs: [...c.caracs] } : {}),
    })),
    avant: avant,
  }];
  sauvegarder();
}

// La dernière montée, si elle correspond bien au niveau actuel.
function derniereMontee(perso) {
  const m = perso.montees[perso.montees.length - 1];
  return m && m.niveau === perso.niveau ? m : null;
}

// ANNULER la dernière montée : on remet la photo. Renvoie false si rien n'a
// changé. On travaille sur une copie, validée avant de remplacer le perso
// (la photo peut venir d'un fichier importé et abîmé).
function annulerMontee(perso) {
  const m = derniereMontee(perso);
  if (!m || !confirm(TEXTES.confirmerAnnulerMontee(m.niveau - 1))) return false;
  const a = structuredClone(m.avant);
  const copie = structuredClone(perso);
  try {
    copie.niveau = a.niveau;
    CARACS.forEach(([cle]) => { copie.caracs[cle].base = a.bases[cle]; });
    // Emplacement de PV en moins : on retire aussi le PV reçu avec.
    const pv = copie.ressources.pv;
    pv.actuel = borner(pv.actuel - Math.max(0, pv.max - a.pvMax), 0, a.pvMax);
    pv.max = a.pvMax;
    const stress = copie.ressources.stress;
    stress.max = a.stressMax;
    stress.actuel = Math.min(stress.actuel, stress.max);
    ["evasion", "seuilMajeur", "seuilGrave"].forEach((cle) => { copie.defense[cle] = a[cle]; });
    ["experiences", "competence", "cartes", "coffre", "rangSousClasse"].forEach((cle) => { copie[cle] = a[cle]; });
    copie.montees.pop();   // pop = retire le dernier élément
  } catch (erreur) {
    alert(TEXTES.monteeIllisible);
    return false;
  }
  if (!persoValide(copie)) {
    alert(TEXTES.monteeIllisible);
    return false;
  }
  personnages[personnages.findIndex((p) => p.id === perso.id)] = copie;
  sauvegarder();
  return true;
}

// --- Affichage de la montée ---

// Un menu de cartes + l'aperçu du texte de la carte choisie.
function menuCarte(role, index, valeur, cartes, premiere, plusTard) {
  const options = cartes.map((c) =>
    `<option value="${c.id}" ${c.id === valeur ? "selected" : ""}>${TEXTES.niv(c.niveau)} · ${echapper(nomEntree(c))}</option>`
  ).join("");
  const choisie = trouverEntree("cartes", valeur);
  const domaine = choisie && trouverEntree("domaines", choisie.domaine);
  return `
      <select data-montee="${role}" data-index="${index}">
        <option value="">${premiere}</option>
        ${options}
        ${plusTard ? `<option value="${PLUS_TARD}" ${valeur === PLUS_TARD ? "selected" : ""}>${TEXTES.plusTard}</option>` : ""}
      </select>
    </label>
    ${choisie ? `
      <div class="apercu-carte" style="--d1:${couleurSure(domaine && domaine.couleur)}"><span class="secondaire">${domaine ? echapper(nomEntree(domaine)) : "?"} · ${labelType(choisie.type)} · ${TEXTES.rappelCourt(choisie.rappel)}</span>
${echapper(choisie.texte)}</div>` : ""}
  `;
}

// La liste des améliorations d'un palier. ■ = case déjà utilisée,
// ✓ = prise maintenant, □ = libre.
function blocPalier(perso, [palier, min, max]) {
  const lignes = AMELIORATIONS.filter((a) => palier >= a.depuis).map((a) => {
    const prises = casesPrises(perso, palier, a.type);
    const maintenant = nbChoisis(a.type, palier);
    const cases = "■".repeat(prises) + "✓".repeat(maintenant) + "□".repeat(Math.max(0, a.cases - prises - maintenant));
    const raison = raisonRefus(perso, palier, a);
    // Pas de raison affichée sur une ligne qu'on vient de prendre.
    const texteRaison = maintenant > 0 ? "" : raison.trim();
    return `
      <button class="amelioration ${maintenant > 0 ? "prise" : ""}" data-action="choisir-amelioration"
        data-palier="${palier}" data-type="${a.type}" ${raison ? "disabled" : ""}>
        <span class="cases-am" aria-hidden="true">${cases}</span>
        <span>${a.label(Math.min(montee.niveau, niveauMaxPalier(palier)))}${texteRaison ? `<span class="raison">${texteRaison}</span>` : ""}</span>
      </button>`;
  }).join("");
  return `<h4>${TEXTES.palierN(palier, min, max)}</h4>${lignes}`;
}

// Le détail d'un choix : 2 caracs, 2 expériences, une carte… ou rien.
function detailChoix(perso, c, index) {
  const puce = (valeur, label, prise, bloquee) => `
    <button class="puce" data-action="detail-amelioration" data-index="${index}" data-valeur="${valeur}"
      aria-pressed="${prise}" ${bloquee && !prise ? "disabled" : ""}>${label}</button>`;
  const titre = infoAmelioration(c.type).label(Math.min(montee.niveau, niveauMaxPalier(c.palier)));

  let corps = "";
  if (c.type === "caracs") {
    // Interdites : déjà marquées, ou prises par l'AUTRE choix de caracs.
    const interdites = [...caracsMarquees(perso),
      ...montee.choix.filter((x) => x !== c).flatMap((x) => x.caracs)];
    corps = `<p class="aide">${TEXTES.choisirDeux(c.caracs.length)}</p><div class="puces">` + CARACS.map(([cle, label]) => {
      const base = perso.caracs[cle].base;
      return puce(cle, `${label} ${signe(base)}${c.caracs.includes(cle) ? ` → ${signe(base + 1)}` : ""}`,
        c.caracs.includes(cle), interdites.includes(cle) || c.caracs.length >= 2);
    }).join("") + "</div>";
  } else if (c.type === "experiences") {
    corps = `<p class="aide">${TEXTES.choisirDeux(c.experiences.length)}</p><div class="puces">` + experiencesMontee(perso)
      .map((nom, i) => puce(i, echapper(nom), c.experiences.includes(i), c.experiences.length >= 2)).join("") + "</div>";
  } else if (c.type === "carte") {
    const max = Math.min(montee.niveau, niveauMaxPalier(c.palier));
    corps = `<label class="champ">${TEXTES.carteAChoisir}` + menuCarte("choix", index, c.carte, cartesPrenables(perso, max, c.carte), TEXTES.choisir, false);
  } else if (c.type === "sousClasse") {
    // Avec 2 rangs pris d'un coup, chacun affiche le sien.
    const avant = montee.choix.slice(0, index).filter((x) => x.type === "sousClasse").length;
    corps = `<p class="aide">${TEXTES.rangsSousClasse[perso.rangSousClasse + avant]}</p>`;
  }
  return `
    <div class="capacite-edition">
      <div class="barre">
        <span>${titre}</span>
        <button class="retirer-capacite" data-action="retirer-amelioration" data-index="${index}">✕</button>
      </div>
      ${corps}
    </div>`;
}

function afficherMontee(perso) {
  const n = montee.niveau;
  const d = perso.defense;
  const palierActuel = palierDuNiveau(n);
  // Le palier en cours d'abord, puis les précédents.
  const paliers = PALIERS.filter(([p]) => p <= palierActuel).reverse();
  const rendue = trouverEntree("cartes", montee.rendue);
  const seuils = [d.seuilMajeur, d.seuilGrave].every((v) => v === null)
    ? `<p class="aide">${TEXTES.seuilsPasSaisis}</p>`
    : `<p>${[d.seuilMajeur, d.seuilGrave].map((v) => (v === null ? "—" : `${v} → ${v + 1}`)).join(" · ")}</p>
       <p class="aide">${TEXTES.seuilsAide}</p>`;

  return `
    <button class="retour" data-action="quitter-montee">${TEXTES.annuler}</button>
    <h2>${TEXTES.titreMontee(echapper(nomAffiche(perso)), n)}</h2>
    <article class="fiche fiche-perso">
      ${ouvrePalier(n) ? `
        <h3>${TEXTES.gainsPalier}</h3>
        <p>${TEXTES.gainCompetence(perso.competence, competenceApresPalier(perso))}</p>
        ${n > 2 ? `<p>${TEXTES.gainMarques}</p>` : ""}
        <label class="champ">${TEXTES.nouvelleExperience}
          <input type="text" data-montee="experience" placeholder="${TEXTES.exempleExperience}" value="${echapper(montee.experience)}">
        </label>` : ""}

      <h3>${TEXTES.ameliorations(choixUtilises(), CHOIX_PAR_NIVEAU)}</h3>
      <p class="aide">${TEXTES.aideAmeliorations}</p>
      ${paliers.map((p) => blocPalier(perso, p)).join("")}
      ${montee.choix.length > 0 ? `<h4>${TEXTES.tesChoix}</h4>` : ""}
      ${montee.choix.map((c, i) => detailChoix(perso, c, i)).join("")}

      <h3>${TEXTES.seuilsMontee}</h3>
      ${seuils}

      <h3>${TEXTES.titreCartes}</h3>
      <label class="champ">${TEXTES.nouvelleCarte(n)}
      ${menuCarte("carte", "", montee.carte, cartesPrenables(perso, n, montee.carte), TEXTES.choisir, true)}

      ${cartesDuPerso(perso).length > 0 ? `
        <h4>${TEXTES.echange}</h4>
        <p class="aide">${TEXTES.aideEchange}</p>
        <label class="champ">${TEXTES.carteRendue}
        ${menuCarte("rendue", "", montee.rendue, cartesDuPerso(perso), TEXTES.aucunEchange, false)}
        ${rendue ? `<label class="champ">${TEXTES.cartePrise}
          ${menuCarte("prise", "", montee.prise, cartesPrenables(perso, rendue.niveau, montee.prise), TEXTES.choisir, false)}` : ""}` : ""}
      ${cartesActives(perso).length + 1 + nbChoisis("carte") > ACTIVES_MAX ? `<p class="aide">${TEXTES.versLeCoffre(ACTIVES_MAX)}</p>` : ""}
    </article>
    <button class="ajouter" data-action="valider-montee">${TEXTES.validerMontee(n)}</button>
  `;
}

// --- Affichage du coffre ---
function afficherGestionCartes(perso) {
  const actives = cartesActives(perso);
  const rangees = cartesAuCoffre(perso);
  const plein = actives.length >= ACTIVES_MAX;
  const bloc = (c, boutons) => {
    const domaine = trouverEntree("domaines", c.domaine);
    return `
      <div class="carte-rangee" style="--d1:${couleurSure(domaine && domaine.couleur)}">
        <strong>${echapper(nomEntree(c))}</strong>
        <span class="secondaire"> · ${TEXTES.niv(c.niveau)} · ${TEXTES.rappelCourt(c.rappel)}</span>
        <p>${echapper(c.texte)}</p>
        <div class="puces">${boutons}</div>
      </div>`;
  };
  return `
    <button class="retour" data-action="retour-fiche">${repos ? TEXTES.retourRepos : TEXTES.retourFiche}</button>
    <h2>${TEXTES.titreGestionCartes}</h2>
    <p class="aide">${TEXTES.aideCoffre}</p>
    <h3>${TEXTES.cartesActives(actives.length, ACTIVES_MAX)}</h3>
    ${actives.map((c) => bloc(c, `<button class="puce" data-action="ranger-carte" data-id="${c.id}">${TEXTES.versCoffre}</button>`)).join("")
      || `<p class="vide">${TEXTES.aucuneCarte}</p>`}
    <h3>${TEXTES.cartesCoffre(rangees.length)}</h3>
    ${plein && rangees.length > 0 ? `<p class="aide">${TEXTES.coffrePlein(ACTIVES_MAX)}</p>` : ""}
    ${rangees.map((c) => bloc(c, `
      <button class="puce" data-action="rappeler-carte" data-id="${c.id}" data-payer="non" ${plein ? "disabled" : ""}>${TEXTES.rappelGratuit}</button>
      ${c.rappel > 0 ? `<button class="puce" data-action="rappeler-carte" data-id="${c.id}" data-payer="oui" ${plein ? "disabled" : ""}>${TEXTES.rappelStress(c.rappel)}</button>` : ""}`)).join("")
      || `<p class="vide">${TEXTES.aucuneCarte}</p>`}
  `;
}


// --- 3a-bis. LES REPOS (V0.10) -------------------------------
// Règles vérifiées dans le SRD 2.0 (p. 52) : 2 actions par repos (la même
// peut être prise 2 fois). Court = 1d4 + tier du perso ; long = tout.

// Une ligne = une action.
//   allie = peut viser quelqu'un d'autre   court = existe en repos court ?
const ACTIONS_REPOS = [
  { type: "pv", allie: true, court: true },
  { type: "stress", allie: false, court: true },
  { type: "armure", allie: true, court: true },
  { type: "espoir", allie: false, court: true },
  { type: "projet", allie: false, court: false },
];
const ACTIONS_PAR_REPOS = 2;

function infoRepos(type) {
  return ACTIONS_REPOS.find((a) => a.type === type);
}

// Ce choix demande-t-il un d4 ? (repos court, et tout sauf l'Espoir)
function demandeDe(choix) {
  return repos.type === "court" && choix.type !== "espoir";
}

function ouvrirRepos() {
  // type "" = pas encore choisi. enPlus = actions en plus données par une capacité.
  repos = { type: "", choix: [], enPlus: 0 };
}

// Combien rend ce choix ? Infinity = "tout" (le Clamp fera le reste).
// null = dé pas encore lancé.
function montantRepos(perso, choix) {
  if (choix.type === "espoir") return choix.aPlusieurs ? 2 : 1;
  if (repos.type === "long") return Infinity;
  return choix.de === 0 ? null : choix.de + palierDuNiveau(perso.niveau);
}

// Applique les choix à un perso. Sert 2 fois : sur une COPIE pour l'aperçu,
// sur le vrai perso à la validation → l'aperçu ne peut pas mentir.
function appliquerRepos(perso) {
  const r = perso.ressources;
  const a = perso.defense.armure;
  repos.choix.forEach((c) => {
    const n = montantRepos(perso, c);
    if (n === null || c.allie || c.type === "projet") return;
    // Rappel : PV et Espoir comptent ce qu'il RESTE (ils montent) ; Stress
    // et armure comptent ce qui est MARQUÉ (ils descendent).
    if (c.type === "pv") r.pv.actuel = Math.min(r.pv.max, r.pv.actuel + n);
    if (c.type === "espoir") r.espoir.actuel = Math.min(r.espoir.max, r.espoir.actuel + n);
    if (c.type === "stress") r.stress.actuel = Math.max(0, r.stress.actuel - n);
    if (c.type === "armure") a.actuel = Math.max(0, a.actuel - n);
  });
}

function afficherRepos(perso) {
  const entete = `
    <button class="retour" data-action="quitter-repos">${TEXTES.annuler}</button>
    <h2>${TEXTES.titreRepos(echapper(nomAffiche(perso)))}</h2>`;
  const puce = (action, donnees, label, prise) =>
    `<button class="puce" data-action="${action}" ${donnees} aria-pressed="${prise}">${label}</button>`;
  const types = `
    <div class="puces">
      ${puce("type-repos", 'data-type="court"', TEXTES.reposCourt, repos.type === "court")}
      ${puce("type-repos", 'data-type="long"', TEXTES.reposLong, repos.type === "long")}
    </div>`;
  if (!repos.type) return `${entete}<article class="fiche">${types}<p class="aide">${TEXTES.aideTypeRepos}</p></article>`;

  const court = repos.type === "court";
  const tier = palierDuNiveau(perso.niveau);
  const max = ACTIONS_PAR_REPOS + repos.enPlus;
  const complet = repos.choix.length >= max;
  const actions = ACTIONS_REPOS.filter((a) => a.court || !court).map((a) => `
    <button class="amelioration" data-action="ajouter-repos" data-type="${a.type}" ${complet ? "disabled" : ""}>
      <span>${TEXTES.actionsRepos[a.type]}<span class="raison">${TEXTES.effetRepos(a.type, court, tier)}</span></span>
    </button>`).join("");

  const choix = repos.choix.map((c, i) => {
    const n = montantRepos(perso, c);
    const de = demandeDe(c) ? `
      <p class="aide">${TEXTES.resultatD4}</p>
      <div class="puces">
        ${[1, 2, 3, 4].map((v) => puce("de-repos", `data-index="${i}" data-valeur="${v}"`, v, c.de === v)).join("")}
        ${puce("de-repos", `data-index="${i}" data-valeur="0"`, TEXTES.lancerD4, false)}
      </div>` : "";
    const cible = infoRepos(c.type).allie ? `
      <div class="puces">
        ${puce("cible-repos", `data-index="${i}" data-valeur="non"`, TEXTES.surMoi, !c.allie)}
        ${puce("cible-repos", `data-index="${i}" data-valeur="oui"`, TEXTES.surAllie, c.allie)}
      </div>` : "";
    const groupe = c.type === "espoir" ? `
      <div class="puces">
        ${puce("groupe-repos", `data-index="${i}" data-valeur="non"`, TEXTES.prepSeul, !c.aPlusieurs)}
        ${puce("groupe-repos", `data-index="${i}" data-valeur="oui"`, TEXTES.prepGroupe, c.aPlusieurs)}
      </div>` : "";
    // Pour un allié, on ne touche pas à SA fiche (elle est sur son
    // téléphone) : on dit juste combien il récupère.
    const allie = c.allie && n !== null ? `<p>${TEXTES.pourAllie(c.type, n)}</p>` : "";
    return `
      <div class="capacite-edition">
        <div class="barre">
          <span>${TEXTES.actionsRepos[c.type]}</span>
          <button class="retirer-capacite" data-action="retirer-repos" data-index="${i}">✕</button>
        </div>
        ${cible}${de}${groupe}${allie}
      </div>`;
  }).join("");

  // Aperçu : on applique sur une copie et on compare.
  const apres = structuredClone(perso);
  appliquerRepos(apres);
  const lignes = [
    [TEXTES.hp, perso.ressources.pv, apres.ressources.pv],
    [TEXTES.stress, perso.ressources.stress, apres.ressources.stress],
    [TEXTES.hope, perso.ressources.espoir, apres.ressources.espoir],
    [TEXTES.armureMarquee, perso.defense.armure, apres.defense.armure],
  ].filter(([, avant]) => avant.max !== null)
    .map(([label, avant, ensuite]) => `
      <div class="ligne-valeur"><span>${label}</span>
        <span>${avant.actuel === ensuite.actuel ? avant.actuel : `${avant.actuel} → <strong>${ensuite.actuel}</strong>`} / ${avant.max}</span></div>`).join("");

  return `
    ${entete}
    <article class="fiche fiche-perso">
      ${types}
      <p class="aide">${court ? TEXTES.aideReposCourt : TEXTES.aideReposLong}</p>
      ${perso.cartes.length > 0 ? `<button class="retour plein" data-action="gerer-cartes">${TEXTES.cartesRepos}</button>` : ""}
      <h3>${TEXTES.actionsTitre(repos.choix.length, max)}</h3>
      ${actions}
      ${complet ? `<button class="petit-ajout" data-action="action-en-plus">${TEXTES.actionEnPlus}</button>` : ""}
      ${choix ? `<h4>${TEXTES.tesChoix}</h4>${choix}` : ""}
      <h3>${TEXTES.apresRepos}</h3>
      ${lignes}
    </article>
    <button class="ajouter" data-action="valider-repos">${TEXTES.validerRepos}</button>
  `;
}

// --- 3b. EXPORT / IMPORT JSON --------------------------------

function exporter() {
  // Même enveloppe que la sauvegarde. null, 2 = texte indenté, lisible à l'œil.
  const texte = JSON.stringify(enveloppe(), null, 2);

  // Blob = un "fichier en mémoire". createObjectURL lui donne une adresse
  // temporaire, qu'on met sur un lien <a download> invisible qu'on "clique".
  const blob = new Blob([texte], { type: "application/json" });
  telecharger(blob, `duality-companion-${new Date().toISOString().slice(0, 10)}.json`); // ex. duality-companion-2026-11-07.json
}

function telecharger(blob, nom) {
  const url = URL.createObjectURL(blob);
  const lien = document.createElement("a");
  lien.href = url;
  lien.download = nom;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000); // libère la mémoire un peu après
}

// async = fonction qui peut "attendre" (await) sans bloquer l'app,
// comme un nœud latent (Delay, Async Load Asset) en Blueprint.
async function importer(fichier) {
  let donnees;
  try {
    const texte = await fichier.text(); // lecture du fichier : prend un peu de temps
    donnees = JSON.parse(texte);
  } catch (erreur) {
    alert(TEXTES.jsonIllisible);
    return;
  }

  // migrer() renvoie un objet au format actuel : on lit AVANT ce qui dit
  // "ceci est un perso / une table / des listes" (donnees peut être null).
  const partage = donnees !== null ? donnees.partage : undefined;
  const exporteLe = partage ? donnees.exporteLe : null;

  const resultat = migrer(donnees); // même escalier que la sauvegarde locale
  if (!resultat) {
    alert(TEXTES.pasUneSauvegarde);
    return;
  }
  if (partage) {
    recevoir(partage, resultat, exporteLe);
    return;
  }

  const ok = confirm(TEXTES.confirmerImport(resultat.personnages.length, personnages.length));
  if (!ok) return;

  // Filet : on garde la liste actuelle de côté avant de l'écraser.
  localStorage.setItem(CLE_SAUVEGARDE + "-avant-import", localStorage.getItem(CLE_SAUVEGARDE));

  // L'import remplace TOUT : persos ET listes.
  personnages = resultat.personnages;
  listes = resultat.listes;
  tableActive = resultat.table;
  persoOuvertId = null;
  modeEdition = false;
  ecran = null;
  montee = null;
  repos = null;
  sauvegarder();
  rendre();
}

// --- 3c. ENVOYER / RECEVOIR : un perso, la table, ou les listes ------
// Les 3 fichiers = la même enveloppe que la sauvegarde complète (donc
// migrer() marche pareil) + partage: "perso" | "table" | "ressources".
// Différence clé avec la sauvegarde complète : recevoir AJOUTE ou MET À
// JOUR, sans jamais rien effacer.

// Les persos de la table, dans l'ordre d'ajout. Un id sans perso est ignoré.
function persosDeLaTable() {
  return tableActive.persos.map((id) => trouverPerso(id)).filter((p) => p);
}

// Les entrées de listes dont ces persos ont besoin. On prend TOUTES les
// cartes des domaines de leur classe, pas juste les leurs : le joueur pourra
// ainsi monter de niveau sur son téléphone.
// Set = un tableau sans doublons ; .has = "Contains".
function listesUtiles(persos) {
  const ids = (champ) => new Set(persos.map((p) => p[champ]));
  const utiles = (cle, champ) => listes[cle].filter((e) => ids(champ).has(e.id));
  const classes = utiles("classes", "classe");
  const domaines = new Set([
    ...classes.flatMap((c) => c.domaines),
    ...persos.flatMap((p) => cartesDuPerso(p).map((c) => c.domaine)),
  ]);
  return {
    classes: classes,
    sousClasses: utiles("sousClasses", "sousClasse"),
    ascendances: utiles("ascendances", "ascendance"),
    communautes: utiles("communautes", "communaute"),
    domaines: listes.domaines.filter((e) => domaines.has(e.id)),
    cartes: listes.cartes.filter((e) => domaines.has(e.domaine)),
  };
}

// PIÈGE : les 2 persos d'exemple ont le même id sur TOUS les téléphones
// ("perso-1", "perso-2"). Envoyés tels quels, ils écraseraient ceux du
// joueur → on leur donne d'abord un vrai id unique, gardé ensuite.
function assurerIdsUniques(persos) {
  persos.filter((p) => /^perso-\d$/.test(p.id)).forEach((p) => {
    const nouveau = `perso-${Date.now()}-${p.id.slice(-1)}`;
    tableActive.persos = tableActive.persos.map((id) => (id === p.id ? nouveau : id));
    if (persoOuvertId === p.id) persoOuvertId = nouveau;
    p.id = nouveau;
  });
  sauvegarder();
  rendre();   // les boutons portent l'id dans leur HTML : on les redessine
}

function envoyerPerso(perso) {
  assurerIdsUniques([perso]);
  envoyer("perso", nomAffiche(perso), [perso], listesUtiles([perso]), tableNeuve());
}

function envoyerTable() {
  const persos = persosDeLaTable();
  if (persos.length === 0) {
    alert(TEXTES.tableSansPerso);
    return;
  }
  assurerIdsUniques(persos);
  envoyer("table", "table-" + tableActive.nom, persos, listesUtiles(persos), tableActive);
}

function envoyerListes() {
  envoyer("ressources", "listes", [], listes, tableNeuve());
}

async function envoyer(partage, nomFichier, persos, listesJointes, table) {
  const texte = JSON.stringify({
    version: VERSION_DONNEES,
    partage: partage,
    exporteLe: new Date().toISOString(),
    personnages: persos,
    listes: listesJointes,
    table: table,
  }, null, 2);

  // Menu "Partager" du téléphone (WhatsApp, Drive…). Chrome Android refuse
  // de partager un .json → .txt, au contenu identique.
  const nom = `duality-${versId(nomFichier) || partage}.txt`;
  const fichier = new File([texte], nom, { type: "text/plain" });
  if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
    try {
      await navigator.share({ files: [fichier] });
      return;
    } catch (erreur) {
      if (erreur.name === "AbortError") return;   // menu refermé : rien à faire
      console.warn("Partage impossible, on télécharge :", erreur);
    }
  }
  telecharger(fichier, nom);   // PC, ou partage refusé
}

// Un fichier reçu vient de QUELQU'UN D'AUTRE : ses ids finissent dans le HTML
// (data-id="..."), donc on n'accepte que lettres, chiffres, "-" et "_".
function idsSurs({ personnages: persos, listes: l, table }) {
  const ok = (id) => /^[\p{L}\p{N}_-]+$/u.test(id);
  return persos.every((p) => [p.id, ...p.cartes, ...p.coffre].every(ok))
    && new Set(persos.map((p) => p.id)).size === persos.length   // pas de doublon
    && ok(table.id) && table.persos.every(ok)
    && Object.values(l).flat().every((e) => ok(e.id))
    && l.classes.every((e) => e.domaines.every((d) => d === "" || ok(d)))
    && l.sousClasses.every((e) => ok(e.classe))
    && l.cartes.every((e) => ok(e.domaine));
}

// Compare les listes reçues aux miennes : ce qui manque, ce qui diffère.
function comparerListes(recues) {
  const nouvelles = [];
  const differentes = [];
  Object.keys(LISTES_VIDES).forEach((cle) => {
    recues[cle].forEach((e) => {
      const mienne = trouverEntree(cle, e.id);
      if (!mienne) nouvelles.push([cle, e]);
      else if (JSON.stringify(mienne) !== JSON.stringify(e)) differentes.push([cle, e]);
    });
  });
  return { nouvelles, differentes };
}

// La question à poser selon le type de fichier. Renvoie false si on arrête.
function accepterReception(partage, recu, date, { nouvelles, differentes }) {
  if (partage === "ressources") {
    if (nouvelles.length + differentes.length === 0) {
      alert(TEXTES.listesAJour);
      return false;
    }
    return confirm(TEXTES.confirmerListes(date, nouvelles.length, differentes.length));
  }
  if (partage === "perso") {
    const perso = recu.personnages[0];
    const mien = trouverPerso(perso.id);
    return confirm(mien
      ? TEXTES.confirmerMajPerso(nomAffiche(mien), nomAffiche(perso), date)
      : TEXTES.confirmerAjoutPerso(nomAffiche(perso), date));
  }
  // Table : on annonce qui est ajouté, qui est remplacé, et si elle prend la
  // place d'une AUTRE table (inutile de le dire si celle-ci est vide).
  const autreTable = recu.table.id !== tableActive.id && persosDeLaTable().length > 0;
  return confirm(TEXTES.confirmerTable(
    recu.table.nom.trim() || TEXTES.nomTableDefaut, date,
    recu.personnages.filter((p) => !trouverPerso(p.id)).map(nomAffiche),
    recu.personnages.filter((p) => trouverPerso(p.id)).map(nomAffiche),
    autreTable ? tableActive.nom : ""
  ));
}

function recevoir(partage, recu, exporteLe) {
  const nbAttendu = { perso: recu.personnages.length === 1, table: true, ressources: recu.personnages.length === 0 };
  if (!nbAttendu[partage] || !idsSurs(recu)) {
    alert(TEXTES.pasUneSauvegarde);
    return;
  }
  const d = new Date(exporteLe);
  const date = isNaN(d) ? TEXTES.dateInconnue
    : d.toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

  const { nouvelles, differentes } = comparerListes(recu.listes);
  if (!accepterReception(partage, recu, date, { nouvelles, differentes })) return;

  // LISTES : ce qui manque est ajouté sans demander ; ce qui existe mais
  // DIFFÈRE n'est remplacé qu'avec accord (le fichier d'un joueur peut être
  // plus vieux que les corrections du MJ). Rien n'est jamais retiré.
  const noms = differentes.slice(0, 5).map(([, e]) => nomEntree(e)).join(", ") + (differentes.length > 5 ? "…" : "");
  const prendre = differentes.length > 0 && confirm(TEXTES.confirmerMajListes(differentes.length, noms));

  localStorage.setItem(CLE_SAUVEGARDE + "-avant-import", localStorage.getItem(CLE_SAUVEGARDE));
  nouvelles.forEach(([cle, e]) => listes[cle].push(e));
  if (prendre) {
    differentes.forEach(([cle, e]) => { listes[cle] = listes[cle].map((x) => (x.id === e.id ? e : x)); });
  }

  // PERSOS : même id = le même perso, qui revient → remplacé. Sinon ajouté.
  recu.personnages.forEach((p) => {
    const i = personnages.findIndex((x) => x.id === p.id);
    if (i === -1) personnages.push(p);
    else personnages[i] = p;
  });

  // TABLE : la même → on additionne les membres ; une autre → elle devient
  // la table active (les persos de l'ancienne passent dans "Autres persos").
  if (partage === "table") {
    const avant = recu.table.id === tableActive.id ? tableActive.persos : [];
    tableActive = { ...recu.table, persos: [...new Set([...avant, ...recu.table.persos])] };
  }
  sauvegarder();

  // On ouvre ce qu'on vient de recevoir : c'est la confirmation visible.
  persoOuvertId = partage === "perso" ? recu.personnages[0].id : null;
  ecran = partage === "ressources" ? "listes" : null;
  modeEdition = false;
  montee = null;
  repos = null;
  indexDeck = 0;
  rendre();
  window.scrollTo(0, 0);
}

// --- 4. LE RENDU : quel écran afficher ? ---------------------
// Comme un "Widget Switcher" : selon l'état, on affiche un des 4 écrans.
function rendre() {
  const zone = document.getElementById("app");
  if (ecran === "apropos") {
    zone.innerHTML = afficherAPropos();
    return;
  }
  if (ecran === "table") {
    zone.innerHTML = afficherTable();
    return;
  }
  // Filet : si l'entrée a disparu (ex. import entre-temps), on revient aux listes.
  if (ecran === "entree") {
    const existe = entreeEditee && (entreeEditee.id
      ? trouverEntree(entreeEditee.cle, entreeEditee.id)
      : trouverEntree(PARENTS[entreeEditee.cle].liste, entreeEditee.parent));   // création : le parent doit exister
    if (!existe) entreeEditee = null;
    if (existe) {
      zone.innerHTML = afficherEditionEntree();
      return;
    }
    ecran = "listes";
  }
  if (ecran === "listes") {
    zone.innerHTML = afficherGestionListes();
    return;
  }
  const perso = trouverPerso(persoOuvertId);
  if (perso && ecran === "cartes") {
    zone.innerHTML = afficherGestionCartes(perso);
    return;
  }
  if (perso && ecran === "repos" && repos) {
    zone.innerHTML = afficherRepos(perso);
    return;
  }
  if (perso && ecran === "montee" && montee) {
    zone.innerHTML = afficherMontee(perso);
    return;
  }
  zone.innerHTML = perso ? afficherPersonnage(perso) : afficherListe();
  // Le HTML vient d'être recréé : le deck repart à 0. On le replace
  // (sans animation) sur la carte où on était.
  allerCarte(indexDeck, false);
}

// --- 5. LES ÉVÉNEMENTS : un seul écouteur pour tous les clics ----
// Chaque bouton porte un data-action qui dit ce qu'il fait.
// On lit l'action, puis on "switch" dessus (= Switch on String).
document.getElementById("app").addEventListener("click", (event) => {
  const bouton = event.target.closest("button[data-action]");
  if (!bouton) return;

  switch (bouton.dataset.action) {
    case "deck-precedente":
      allerCarte(indexDeck - 1, true);
      return;   // pas de rendre() : le navigateur fait défiler tout seul
    case "deck-suivante":
      allerCarte(indexDeck + 1, true);
      return;
    case "ouvrir":
      persoOuvertId = bouton.dataset.id;
      indexDeck = 0;   // nouveau perso → première carte
      champsAutre.clear();
      jetonSelectionne = null;
      caracOuverte = null;
      preparerBrouillon(trouverPerso(persoOuvertId));
      break;
    case "ouvrir-carac":
      // Toucher la carac ouverte la referme ; toucher une autre l'ouvre à sa place.
      caracOuverte = caracOuverte === bouton.dataset.cle ? null : bouton.dataset.cle;
      break;
    case "armure":
      toucherBouclier(trouverPerso(persoOuvertId), Number(bouton.dataset.index));
      break;
    case "modif":
      modifierModif(trouverPerso(persoOuvertId), bouton.dataset.cle, Number(bouton.dataset.delta));
      break;
    case "retirer-modifs":
      retirerModifs(trouverPerso(persoOuvertId));
      caracOuverte = null;
      break;
    case "jeton": {
      const v = Number(bouton.dataset.valeur);
      // Toucher le jeton déjà allumé le relâche (= Flip Flop sur la sélection).
      jetonSelectionne = jetonSelectionne === v ? null : v;
      break;
    }
    case "poser": {
      const perso = trouverPerso(persoOuvertId);
      const cle = bouton.dataset.cle;
      const actuel = perso.caracs[cle].base;
      if (jetonSelectionne !== null) {
        // On pose le jeton en main. S'il y avait déjà une valeur, elle
        // retourne toute seule dans la réserve (recalculée par reserve()).
        perso.caracs[cle].base = jetonSelectionne;
        jetonSelectionne = null;
      } else if (actuel !== null) {
        // Main vide + case remplie → on REPREND sa valeur en main.
        perso.caracs[cle].base = null;
        jetonSelectionne = actuel;
      }
      sauvegarder();
      break;
    }
    // --- Coffre ---
    case "gerer-cartes":
      ecran = "cartes";
      break;
    case "retour-fiche":
      ecran = repos ? "repos" : null;   // les cartes s'ouvrent aussi pendant un repos
      break;
    case "ranger-carte":
      rangerCarte(trouverPerso(persoOuvertId), bouton.dataset.id);
      break;
    case "rappeler-carte":
      rappelerCarte(trouverPerso(persoOuvertId), bouton.dataset.id, bouton.dataset.payer === "oui");
      break;

    // --- Repos ---
    case "ouvrir-repos":
      ouvrirRepos();
      caracOuverte = null;
      ecran = "repos";
      rendre();
      window.scrollTo(0, 0);
      return;
    case "quitter-repos":
      repos = null;
      ecran = null;
      break;
    case "type-repos":
      // Changer de type vide les choix : leurs effets ne sont plus les mêmes.
      if (repos.type !== bouton.dataset.type) repos = { type: bouton.dataset.type, choix: [], enPlus: 0 };
      break;
    case "ajouter-repos":
      if (repos.choix.length < ACTIONS_PAR_REPOS + repos.enPlus) {
        repos.choix.push({ type: bouton.dataset.type, de: 0, allie: false, aPlusieurs: false });
      }
      break;
    case "retirer-repos":
      repos.choix.splice(Number(bouton.dataset.index), 1);
      break;
    case "action-en-plus":
      repos.enPlus += 1;
      break;
    case "de-repos":
      // 0 = "🎲 Lancer" : l'app tire de 1 à 4 (≈ Random Integer in Range).
      repos.choix[Number(bouton.dataset.index)].de = Number(bouton.dataset.valeur) || 1 + Math.floor(Math.random() * 4);
      break;
    case "cible-repos":
      repos.choix[Number(bouton.dataset.index)].allie = bouton.dataset.valeur === "oui";
      break;
    case "groupe-repos":
      repos.choix[Number(bouton.dataset.index)].aPlusieurs = bouton.dataset.valeur === "oui";
      break;
    case "valider-repos": {
      const perso = trouverPerso(persoOuvertId);
      if (repos.choix.length === 0 || repos.choix.some((c) => demandeDe(c) && c.de === 0)) {
        alert(repos.choix.length === 0 ? TEXTES.reposSansAction : TEXTES.reposSansDe);
        return;
      }
      appliquerRepos(perso);
      sauvegarder();
      repos = null;
      ecran = null;
      rendre();
      window.scrollTo(0, 0);
      return;
    }

    // --- Montée de niveau ---
    case "ouvrir-montee":
      ouvrirMontee(trouverPerso(persoOuvertId));
      caracOuverte = null;
      ecran = "montee";
      rendre();
      window.scrollTo(0, 0);   // le bouton est en bas de la fiche : on remonte
      return;
    case "quitter-montee":
      if (monteeCommencee() && !confirm(TEXTES.confirmerAbandonMontee)) return;
      montee = null;
      ecran = null;
      break;
    case "choisir-amelioration":
      choisirAmelioration(trouverPerso(persoOuvertId), Number(bouton.dataset.palier), bouton.dataset.type);
      break;
    case "retirer-amelioration":
      montee.choix.splice(Number(bouton.dataset.index), 1);
      break;
    case "detail-amelioration":
      basculerDetail(Number(bouton.dataset.index), bouton.dataset.valeur);
      break;
    case "valider-montee": {
      const perso = trouverPerso(persoOuvertId);
      const manquants = manquantsMontee(perso);
      if (manquants.length > 0) {
        alert(TEXTES.manque(manquants));
        return;
      }
      appliquerMontee(perso);
      montee = null;
      ecran = null;
      indexDeck = 0;
      rendre();
      window.scrollTo(0, 0);
      return;
    }
    case "annuler-montee":
      if (!annulerMontee(trouverPerso(persoOuvertId))) return;
      break;
    case "rang-sous-classe": {
      const perso = trouverPerso(persoOuvertId);
      perso.rangSousClasse = borner(perso.rangSousClasse + Number(bouton.dataset.delta), 1, 3);
      sauvegarder();
      break;
    }
    case "ajouter-experience": {
      const perso = trouverPerso(persoOuvertId);
      perso.experiences.push({ nom: "", bonus: 2 });
      sauvegarder();
      rendre();
      const noms = document.querySelectorAll("[data-exp]");
      noms[noms.length - 1].focus();   // curseur dans le nouveau nom
      return;
    }
    case "retirer-experience":
      trouverPerso(persoOuvertId).experiences.splice(Number(bouton.dataset.index), 1);
      sauvegarder();
      break;
    case "bonus-experience": {
      const x = trouverPerso(persoOuvertId).experiences[Number(bouton.dataset.cle)];
      x.bonus = borner(x.bonus + Number(bouton.dataset.delta), BORNES.experience.min, BORNES.experience.max);
      sauvegarder();
      break;
    }
    case "competence": {
      const perso = trouverPerso(persoOuvertId);
      perso.competence = borner(perso.competence + Number(bouton.dataset.delta), BORNES.competence.min, BORNES.competence.max);
      sauvegarder();
      break;
    }
    case "mj-retirer-carte":
      // Pas de confirmation : "✕ Annuler" de la correction MJ remet tout.
      retirerCartePerso(trouverPerso(persoOuvertId), bouton.dataset.id);
      sauvegarder();
      break;
    case "choisir-carte":
      basculerCarte(trouverPerso(persoOuvertId), bouton.dataset.id);
      break;
    case "retour":
      caracOuverte = null;
      persoOuvertId = null;
      modeEdition = false;
      ecran = null;
      champsAutre.clear();
      break;
    case "listes":
      ecran = "listes";
      entreeEditee = null;
      break;
    case "editer-entree":
      ouvrirEntree(bouton.dataset.cle, bouton.dataset.id, null);
      break;
    case "nouvelle-sous-classe":
      ouvrirEntree("sousClasses", null, bouton.dataset.classe);
      break;
    case "nouvelle-carte":
      ouvrirEntree("cartes", null, bouton.dataset.domaine);
      break;
    case "annuler-entree":
      // Filet anti fausse manip : on ne perd pas un long texte sans prévenir.
      if (brouillonModifie() && !confirm(TEXTES.confirmerAbandon)) return;
      ecran = "listes";
      entreeEditee = null;
      break;
    case "ajouter-capacite":
      entreeEditee.brouillon.capacites.push(
        entreeEditee.cle === "sousClasses" ? { nom: "", texte: "", rang: 1 } : { nom: "", texte: "" });
      rendre();
      // Confort : on place le curseur dans le nom de la nouvelle capacité.
      // querySelectorAll + [length - 1] = le DERNIER champ "nom".
      {
        const noms = document.querySelectorAll('[data-cap-champ="nom"]');
        noms[noms.length - 1].focus();
      }
      return;
    case "retirer-capacite": {
      const i = Number(bouton.dataset.index);
      const c = entreeEditee.brouillon.capacites[i];
      // Confirmation seulement si la capacité contient quelque chose.
      if ((c.nom.trim() || c.texte.trim()) && !confirm(TEXTES.confirmerRetraitCapacite(c.nom.trim()))) return;
      entreeEditee.brouillon.capacites.splice(i, 1);   // splice = Remove Index
      break;
    }
    case "enregistrer-entree": {
      const { cle, id, parent, brouillon } = entreeEditee;
      const capacites = capacitesPropres(brouillon.capacites);
      if (!capacites) return;
      // id null = création (sous-classe), sinon modification.
      // Champs propres à la liste, repris du brouillon.
      const extra = {};
      if (cle === "domaines") extra.couleur = couleurSure(brouillon.couleur);
      if (cle === "classes") extra.domaines = brouillon.domaines.filter((d) => d);   // on retire les "" (aucun)
      if (cle === "cartes") {
        // Texte du <select> → nombre, borné (filet), et texte nettoyé.
        extra.niveau = borner(Number(brouillon.niveau), NIVEAU_CARTE.min, NIVEAU_CARTE.max);
        extra.type = brouillon.type;
        extra.rappel = borner(Number(brouillon.rappel), RAPPEL_CARTE.min, RAPPEL_CARTE.max);
        extra.texte = brouillon.texte.trim();
      }
      // Création : on accroche l'entrée à son parent ({ classe: id } ou { domaine: id }).
      // [PARENTS[cle].champ] entre crochets = un nom de champ calculé.
      const ok = id
        ? modifierEntree(cle, id, brouillon.fr, brouillon.en, capacites, extra)
        : ajouterEntree(cle, brouillon.fr, brouillon.en, { [PARENTS[cle].champ]: parent, capacites: capacites, ...extra });
      // En cas d'erreur (nom vide, doublon), on RESTE sur l'écran
      // (sans rendre(), pour ne pas effacer ce qui a été tapé).
      if (!ok) return;
      ecran = "listes";
      entreeEditee = null;
      break;
    }
    case "apropos":
      ecran = "apropos";
      break;
    case "ajouter-entree": {
      const cle = bouton.dataset.cle;
      // On LIT la page ici (la valeur tapée), mais on ne la modifie pas :
      // la donnée change, puis rendre() redessine tout (champs vidés inclus).
      const fr = document.getElementById(`nouveau-fr-${cle}`).value;
      const en = document.getElementById(`nouveau-en-${cle}`).value;
      // Échec (nom vide, doublon) → pas de rendre() : le texte tapé reste.
      if (!ajouterEntree(cle, fr, en, champsEnPlus(cle))) return;
      break;
    }
    case "retirer-entree": {
      const cle = bouton.dataset.cle;
      const entree = listes[cle].find((e) => e.id === bouton.dataset.id);
      const message = cle === "classes"
        ? TEXTES.confirmerRetraitClasse(nomEntree(entree || {}), listes.sousClasses.filter((sc) => sc.classe === bouton.dataset.id).length)
        : cle === "domaines"
          ? TEXTES.confirmerRetraitDomaine(nomEntree(entree || {}), listes.cartes.filter((c) => c.domaine === bouton.dataset.id).length)
          : TEXTES.confirmerRetrait(nomEntree(entree || {}));
      if (entree && confirm(message)) {
        retirerEntree(cle, entree.id);
      }
      break;
    }
    case "carac":
      modifierCarac(trouverPerso(persoOuvertId), bouton.dataset.cle, Number(bouton.dataset.delta));
      break;
    case "max":
      modifierMax(trouverPerso(persoOuvertId), bouton.dataset.cle, Number(bouton.dataset.delta));
      break;
    case "envoyer-perso":
      envoyerPerso(trouverPerso(persoOuvertId));
      return;
    case "gerer-table":
      ecran = "table";
      break;
    case "ajouter-table":
      if (!tableActive.persos.includes(bouton.dataset.id)) tableActive.persos.push(bouton.dataset.id);
      sauvegarder();
      break;
    case "retirer-table":
      tableActive.persos = tableActive.persos.filter((id) => id !== bouton.dataset.id);
      sauvegarder();
      break;
    case "envoyer-table":
      envoyerTable();
      return;
    case "envoyer-listes":
      envoyerListes();
      return;
    case "exporter":
      exporter();
      break;
    case "importer":
      // On "clique" à sa place sur le sélecteur de fichier caché (dans index.html)
      document.getElementById("fichier-import").click();
      break;
    case "editer":
      caracOuverte = null;
      // Entrer en correction MJ demande confirmation ; en sortir, non.
      if (!modeEdition && !confirm(TEXTES.confirmerCorrection)) break;
      champsAutre.clear();
      if (modeEdition) {
        // "✓ Terminé" : une expérience laissée sans nom est ignorée.
        const perso = trouverPerso(persoOuvertId);
        perso.experiences = perso.experiences.filter((x) => x.nom.trim());
        sauvegarder();
      }
      modeEdition = !modeEdition; // ! = NOT : bascule true ↔ false (= Flip Flop)
      // Entrée → on prend la copie ; sortie par "✓ Done" → on la jette (modifs gardées).
      copieAvantCorrection = modeEdition ? structuredClone(trouverPerso(persoOuvertId)) : null;
      break;
    case "annuler": {
      // On remet la copie À LA MÊME PLACE dans le tableau (findIndex = l'index
      // du perso qui a cet id), pour ne pas changer l'ordre de la liste.
      const i = personnages.findIndex((p) => p.id === copieAvantCorrection.id);
      personnages[i] = copieAvantCorrection;
      sauvegarder();
      copieAvantCorrection = null;
      champsAutre.clear();
      modeEdition = false;
      break;
    }
    case "valider": {
      const perso = trouverPerso(persoOuvertId);
      const manquants = champsManquants(perso);
      if (manquants.length > 0) {
        alert(TEXTES.manque(manquants));
        break;   // on reste sur l'écran de création
      }
      perso.cree = true;
      perso.competence = competenceAuNiveau(perso.niveau);
      sauvegarder();
      champsAutre.clear();
      jetonSelectionne = null;
      modeEdition = false;   // → la fiche s'affiche en mode jeu
      break;
    }
    case "ressource":
      modifierRessource(
        trouverPerso(persoOuvertId),
        bouton.dataset.ressource,
        Number(bouton.dataset.delta)
      );
      break;
    case "ajouter":
      persoOuvertId = ajouterPerso().id; // cree: false → écran de création
      modeEdition = false;
      jetonSelectionne = null;
      break;
    case "dupliquer":
      persoOuvertId = dupliquerPerso(trouverPerso(persoOuvertId)).id;
      modeEdition = true;
      // On entre en édition sur la copie : il faut AUSSI un snapshot, sinon
      // "✕ Cancel" n'aurait rien à restaurer (copieAvantCorrection = null → plantage).
      // Cancel garde la copie telle qu'elle vient d'être créée.
      copieAvantCorrection = structuredClone(trouverPerso(persoOuvertId));
      break;
    case "supprimer": {
      const perso = trouverPerso(persoOuvertId);
      // confirm() = boîte OK / Annuler du navigateur. Renvoie true ou false.
      // Garde-fou : une suppression ne s'annule pas.
      if (confirm(TEXTES.confirmerSuppression(nomAffiche(perso)))) {
        supprimerPerso(persoOuvertId);
        persoOuvertId = null; // le perso n'existe plus → retour à la liste
        modeEdition = false;
      }
      break;
    }
  }

  rendre(); // quelle que soit l'action : état modifié → on réaffiche
});

// --- 6. LA SAISIE : un écouteur pour tous les champs ---------
// "input" se déclenche à CHAQUE frappe (= un Event "On Text Changed").
// On met à jour la donnée et on sauvegarde, mais on NE rappelle PAS
// rendre() : ça reconstruirait le champ et fermerait le clavier.
// Défilement du deck au doigt → on met à jour le compteur.
// Piège : l'événement "scroll" ne REMONTE PAS (pas de "bubbling") jusqu'à
// #app, contrairement à "click". Le true final = écouter en phase de
// "capture" (en descendant vers l'élément), ce qui marche quand même.
document.getElementById("app").addEventListener("scroll", (event) => {
  if (event.target.id !== "deck") return;
  if (cibleDeck !== null) {
    // Animation d'un bouton en cours : on attend d'être arrivé.
    const deck = event.target;
    if (Math.abs(deck.scrollLeft - cibleDeck * pasDeck(deck)) > 2) return;
    cibleDeck = null;
  }
  majDeck();
}, true);

document.getElementById("app").addEventListener("input", (event) => {
  const d = event.target.dataset;
  // Écran d'entrée : on écrit dans le BROUILLON (pas dans la liste, pas de
  // sauvegarde) et sans rendre() : on ne redessine pas pendant la frappe.
  if (d.brouillon) {
    entreeEditee.brouillon[d.brouillon] = event.target.value;
    return;
  }
  if (d.domaine !== undefined) {   // menu "Domaine 1/2" (un <select> déclenche aussi "input")
    entreeEditee.brouillon.domaines[Number(d.domaine)] = event.target.value;
    return;
  }
  if (d.capChamp) {   // data-cap-champ devient dataset.capChamp (tirets → majuscule)
    entreeEditee.brouillon.capacites[Number(d.index)][d.capChamp] = event.target.value;
    return;
  }

  if (d.nomTable !== undefined) {
    tableActive.nom = event.target.value;
    sauvegarder();
    return;
  }

  if (d.montee === "experience") {   // montée de niveau : brouillon, pas de sauvegarde
    montee.experience = event.target.value;
    return;
  }

  if (d.exp !== undefined) {   // nom d'une expérience (création ou correction MJ)
    trouverPerso(persoOuvertId).experiences[Number(d.exp)].nom = event.target.value;
    sauvegarder();
    return;
  }

  if (d.defense) {
    const perso = trouverPerso(persoOuvertId);
    const c = CHAMPS_DEFENSE.find((x) => x.cle === d.defense);
    const n = parseInt(event.target.value, 10);
    // Champ vidé → null (pas saisi) ; sinon on borne (Clamp).
    ecrireDefense(perso, c.cle, Number.isNaN(n) ? null : borner(n, c.min, c.max));
    sauvegarder();
    return;   // pas de rendre() : le clavier resterait ouvert… puis se fermerait
  }

  const champ = event.target.dataset.champ;
  if (!champ) return;
  const perso = trouverPerso(persoOuvertId);

  if (champ === "niveau") {
    const n = parseInt(event.target.value, 10); // texte → nombre entier
    if (Number.isNaN(n)) return;                // champ vide pendant la frappe : on ignore
    perso.niveau = borner(n, BORNES.niveau.min, BORNES.niveau.max);
  } else {
    perso[champ] = event.target.value;
  }
  sauvegarder();
});

// --- 6b. LES MENUS DÉROULANTS --------------------------------
// "change" se déclenche quand on choisit une option dans un <select>.
// Ici on PEUT rappeler rendre() : pas de clavier ouvert à fermer, et il
// faut faire apparaître / disparaître le champ texte de "Other…".
document.getElementById("app").addEventListener("change", (event) => {
  // Correction MJ : menu "Ajouter une carte". L'attribut n'a pas de valeur :
  // dataset vaut "" (donc "faux") → on teste !== undefined.
  if (event.target.dataset.ajoutCarte !== undefined) {
    if (event.target.value) ajouterCartePerso(trouverPerso(persoOuvertId), event.target.value);
    sauvegarder();
    rendre();
    return;
  }

  // Montée de niveau : les menus de cartes.
  if (event.target.tagName === "SELECT" && event.target.dataset.montee) {
    choisirCarteMontee(event.target.dataset.montee, event.target.dataset.index, event.target.value);
    rendre();
    return;
  }

  const champ = event.target.dataset.choix;
  if (!champ) return;   // ex. un champ texte qui perd le focus : pas pour nous
  const perso = trouverPerso(persoOuvertId);
  const valeur = event.target.value;

  if (valeur === VALEUR_AUTRE) {
    champsAutre.add(champ);
    perso[champ] = "";        // le MJ va taper son texte dans le champ libre
  } else {
    champsAutre.delete(champ);
    perso[champ] = valeur;    // un id de la liste, ou "" pour "— Choisir —"
  }
  // Les champs qui DÉPENDENT de celui-ci (la sous-classe dépend de la
  // classe) sont remis à vide : l'ancienne sous-classe n'appartient
  // plus à la nouvelle classe.
  CHAMPS_LISTE.forEach((c) => {
    if (c.parent === champ) perso[c.champ] = "";
  });
  // Nouvelle classe en création → on ne garde que les cartes encore permises
  // (celles d'un domaine commun aux 2 classes restent choisies).
  // Pas en correction MJ : là, le MJ gérera les cartes à la main (étape 4).
  if (champ === "classe" && !perso.cree) perso.cartes = cartesChoisies(perso);
  sauvegarder();
  rendre();
});

// --- 7. LE FICHIER CHOISI POUR L'IMPORT ----------------------
// "change" se déclenche quand l'utilisateur a choisi un fichier.
document.getElementById("fichier-import").addEventListener("change", (event) => {
  const fichier = event.target.files[0]; // files = liste ; on n'en prend qu'un
  if (fichier) importer(fichier);
  // PIÈGE : sans ça, rechoisir le MÊME fichier ne redéclenche pas "change"
  event.target.value = "";
});

// Premier affichage au chargement de la page
sauvegarder(); // enregistre tout de suite la liste (utile juste après la migration)
rendre();

// --- 8. FICHIER REÇU PAR LE MENU "PARTAGER" (Android) --------
// Le service worker (sw.js) a posé le fichier dans une boîte aux lettres et
// ouvert l'app avec ?recu=1. On le prend, on vide la boîte, puis on suit
// exactement le même chemin que le bouton Importer (mêmes questions).
async function ouvrirFichierRecu() {
  if (!new URL(location.href).searchParams.has("recu")) return;
  history.replaceState(null, "", location.pathname);   // enlève ?recu=1 : recharger ne réimporte pas
  const boite = await caches.open("dhc-recu");
  const reponse = await boite.match("fichier-recu");
  await boite.delete("fichier-recu");
  // Une Response a .text(), comme un fichier : importer() ne voit pas la différence.
  if (reponse) importer(reponse);
  else alert(TEXTES.jsonIllisible);
}
ouvrirFichierRecu();
