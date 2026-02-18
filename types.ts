
export interface GemstoneInfo {
  name: string;
  scientificName: string;
  chemicalFormula: string;
  hardness: string;
  colorRange: string;
  origins: string[];
  properties: string;
  history: string;
  isGemstone: boolean;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary';
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
