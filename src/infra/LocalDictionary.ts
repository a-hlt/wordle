import type { DictionaryService, Word } from '../domain/types';

const WORDS: string[] = [
  'ADIEU', 'AIMER', 'ALBUM', 'ALIBI', 'AMOUR', 'ARBRE', 'ARCHE', 'ASSET',
  'AVION', 'BALLE', 'BARBE', 'BIBLE', 'BISON', 'BOIRE', 'BOITE', 'BORNE',
  'BOUES', 'BRAVE', 'BRUIT', 'CABLE', 'CADRE', 'CALME', 'CARTE', 'CHAMP',
  'CHANT', 'CHAOS', 'CHIEN', 'CHORE', 'CIBLE', 'COEUR', 'CORPS', 'COURS',
  'CRAIE', 'CREME', 'CYCLE', 'DANSE', 'DIANT', 'DIVAN', 'DROIT', 'DRAPE',
  'DURIR', 'ECHEC', 'ECRAN', 'ENFER', 'ENVIE', 'ETAPE', 'FARCE', 'FORME',
  'FOSSE', 'FROID', 'FRUIT', 'GEANT', 'GLACE', 'GOMME', 'GRAIN', 'GRAND',
  'GRIVE', 'GUIDE', 'HARPE', 'HEURE', 'IMAGE', 'LAPIN', 'LARGE', 'LAVIS',
  'LECON', 'LIGNE', 'LITRE', 'LIVRE', 'LOIRE', 'LOURD', 'LOYER', 'LUEUR',
  'MAIRE', 'MAINS', 'MARGE', 'MATCH', 'MATIN', 'METRO', 'MONDE', 'MORAL',
  'MOULE', 'MUSEE', 'NAPPE', 'NAVRE', 'NEIGE', 'NIVEA', 'NOCES', 'NUAGE',
  'OCEAN', 'ONGLE', 'ORAGE', 'ORDRE', 'OUEST', 'OUTIL', 'PAUSE', 'PHASE',
  'PHOTO', 'PIANO', 'PIECE', 'PILOT', 'PLAGE', 'PLANE', 'PLANT', 'PLUIE',
  'PLUME', 'POCHE', 'POIDS', 'POINT', 'PORTE', 'POULE', 'PROIE', 'RADIO',
  'REINE', 'REPAS', 'RICHE', 'ROBOT', 'ROUTE', 'SABLE', 'SALLE', 'SANTE',
  'SAPIN', 'SAVON', 'SCENE', 'SEUIL', 'SIEGE', 'SINGE', 'SITUE', 'SOLEI',
  'SOUPE', 'SPORT', 'STADE', 'SUCRE', 'SUJET', 'TABLE', 'TACHE', 'TAPIS',
  'TARIF', 'TASSE', 'TERRE', 'TEXTE', 'TICHE', 'TIGRE', 'TIRER', 'TITRE',
  'TOILE', 'TRAIN', 'TRONE', 'USAGE', 'USINE', 'VALSE', 'VASTE', 'VENTE',
  'VERRE', 'VERTU', 'VIEUX', 'VILLE', 'VIVRE', 'VOILE', 'VOLET'
];

export class LocalDictionary implements DictionaryService {
  async isValidWord(word: string): Promise<boolean> {
    return WORDS.includes(word.toUpperCase());
  }

  async getRandomWord(): Promise<Word> {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    return WORDS[randomIndex] as Word;
  }

  async getAllWords(): Promise<string[]> {
    return [...WORDS];
  }
}
