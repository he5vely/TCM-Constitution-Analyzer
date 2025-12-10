export enum ConstitutionType {
  PingHe = 'PingHe', // 平和质
  QiXu = 'QiXu', // 气虚质
  YangXu = 'YangXu', // 阳虚质
  YinXu = 'YinXu', // 阴虚质
  TanShi = 'TanShi', // 痰湿质
  ShiRe = 'ShiRe', // 湿热质
  XueYu = 'XueYu', // 血瘀质
  QiYu = 'QiYu', // 气郁质
  TeBing = 'TeBing', // 特禀质
}

export type Language = 'en' | 'zh';

export interface QuestionData {
  id: number;
  text: {
    en: string;
    zh: string;
  };
  explanation?: {
    en: string;
    zh: string;
  };
  type: ConstitutionType;
}

export interface ConstitutionResult {
  type: ConstitutionType;
  score: number; // The standardized score (0-100)
  rawScore: number;
  questionCount: number;
  isMain: boolean; // Is this the dominant type?
  isTendency: boolean; // Is there a tendency towards this?
}

export interface AnalysisResult {
  mainTypes: ConstitutionType[];
  tendencies: ConstitutionType[];
  results: ConstitutionResult[];
}