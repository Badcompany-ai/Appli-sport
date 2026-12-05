import { exercice, type Exercice } from './exercices';

/**
 * Fiches propres à l'échauffement (gammes athlétiques).
 * Volontairement hors de la bibliothèque : elles ne doivent jamais servir de remplacement
 * ni apparaître dans les suggestions d'équilibre des muscles.
 */
export const GAMMES: Exercice[] = [
  {
    id: 'gamme-montees-genoux', nom: 'Montées de genoux', mouvement: 'sprint', qualites: ['technique', 'vitesse'],
    primaires: ['quadriceps'], secondaires: ['mollets', 'abdos'], materiel: [],
    difficulte: 1, charge: 'aucune', mesure: 'tenue',
    consignes: [
      'Buste droit, regard devant.',
      'Monter les genoux à hauteur de hanche, en alternance et rapidement.',
      'Rester sur l’avant du pied, les bras accompagnent comme en course.',
      'Avancer lentement sur 15 m : la vitesse est dans les pieds, pas dans le déplacement.'
    ],
    erreurs: ['Se pencher en arrière.', 'Poser le talon.', 'Genoux qui ne montent pas assez.']
  },
  {
    id: 'gamme-talons-fesses', nom: 'Talons-fesses', mouvement: 'sprint', qualites: ['technique', 'vitesse'],
    primaires: ['ischios'], secondaires: ['mollets'], materiel: [],
    difficulte: 1, charge: 'aucune', mesure: 'tenue',
    consignes: [
      'Buste droit, légèrement penché vers l’avant.',
      'Ramener le talon vers la fesse, sous le corps, en alternance et rapidement.',
      'Rester sur l’avant du pied, bras comme en course.',
      'Avancer lentement sur 15 m.'
    ],
    erreurs: ['Lancer le talon loin derrière au lieu de sous la fesse.', 'Se pencher en arrière.', 'Courir trop vite vers l’avant.']
  }
];

const PAR_ID = new Map(GAMMES.map((g) => [g.id, g]));

/** Exercice de la bibliothèque ou fiche d'échauffement. */
export function ficheExercice(id: string): Exercice | undefined {
  return exercice(id) ?? PAR_ID.get(id);
}

/** Mots-clés d'une étape d'échauffement → fiche à montrer. L'ordre suit le texte. */
const CORRESPONDANCES: [RegExp, string][] = [
  [/corde/i, 'corde-intervalles'],
  [/rameur/i, 'rameur-intervalles'],
  [/hanches/i, 'mob-hanches-9090'],
  [/fléchisseurs/i, 'mob-flechisseurs'],
  [/cheville/i, 'mob-cheville-mur'],
  [/serviette|épaules/i, 'mob-epaules-serviette'],
  [/thoracique/i, 'mob-thoracique'],
  [/squats/i, 'squat-poids-corps'],
  [/fentes/i, 'fentes-pdc'],
  [/pompes/i, 'pompes'],
  [/rowings?/i, 'rowing-haltere'],
  [/montées de genoux|gammes/i, 'gamme-montees-genoux'],
  [/talons-fesses|gammes/i, 'gamme-talons-fesses'],
  [/pas chassés/i, 'pas-chasses'],
  [/sauts? progressifs|sauts? .*d’essai/i, 'squat-jump'],
  [/accélérations/i, 'sprint-court']
];

/** Fiches liées à une étape, dans l'ordre où elles apparaissent dans le texte. */
export function fichesEtape(texte: string): Exercice[] {
  const trouves: { pos: number; ex: Exercice }[] = [];
  for (const [motif, id] of CORRESPONDANCES) {
    const m = motif.exec(texte);
    const ex = ficheExercice(id);
    if (m && ex && !trouves.some((t) => t.ex.id === id)) trouves.push({ pos: m.index, ex });
  }
  return trouves.sort((a, b) => a.pos - b.pos).map((t) => t.ex);
}
