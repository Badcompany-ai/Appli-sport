import { describe, expect, it } from 'vitest';
import { fichesEtape, GAMMES } from './fichesEchauffement';
import { EXERCICES } from './exercices';
import { VIDEOS } from './videos';
import { ETAPES_ECHAUFFEMENT } from './programme';

describe('fiches d’échauffement', () => {
  it('relie les étapes aux bonnes fiches, dans l’ordre du texte', () => {
    expect(fichesEtape('Mobilité : hanches 90/90 et cheville genou au mur, 1 minute de chaque côté').map((e) => e.id))
      .toEqual(['mob-hanches-9090', 'mob-cheville-mur']);
    expect(fichesEtape('Gammes : montées de genoux, talons-fesses, pas chassés, 2 × 15 m').map((e) => e.id))
      .toEqual(['gamme-montees-genoux', 'gamme-talons-fesses', 'pas-chasses']);
    expect(fichesEtape('Mobilité : fléchisseurs de hanche et cheville, 1 minute de chaque côté').map((e) => e.id))
      .toEqual(['mob-flechisseurs', 'mob-cheville-mur']);
    expect(fichesEtape('Bien récupérer (2 à 3 minutes) avant chaque épreuve')).toEqual([]);
  });

  it('chaque étape de mobilité ou de gammes du programme a au moins une fiche avec vidéo', () => {
    for (const etape of ETAPES_ECHAUFFEMENT) {
      if (!/mobilité|gammes/i.test(etape)) continue;
      const f = fichesEtape(etape);
      expect(f.length, etape).toBeGreaterThan(0);
      for (const ex of f) expect(VIDEOS[ex.id], ex.id).toBeDefined();
    }
  });

  it('les gammes restent hors de la bibliothèque (jamais proposées en remplacement)', () => {
    for (const g of GAMMES) expect(EXERCICES.some((e) => e.id === g.id)).toBe(false);
  });
});
