export interface ExerciseItem {
  id: string;
  number: number;
  questionEs: string;
  questionHy: string;
  contextEs?: string;
  contextHy?: string;
  options?: {
    id: string;
    text: string;
    translationHy?: string;
  }[];
  correctAnswer: string; // ID of option or exact text
  explanationHy: string;
  hint?: string;
  sampleAnswers?: string[];
  audioText?: string;
}

export interface MatchingPair {
  id: string;
  leftId: string;
  leftTextEs: string;
  leftTextHy: string;
  rightId: string;
  rightTextEs: string;
  rightTextHy: string;
  correctMatch: string; // rightId
}

export interface ErrorFindingItem {
  id: string;
  number: number;
  originalSentence: string;
  translationHy: string;
  wrongPart: string;
  correctPart: string;
  correctedSentence: string;
  isAlreadyCorrect?: boolean;
  explanationHy: string;
}

export interface SectionData {
  id: number;
  slug: string;
  titleHy: string;
  titleEs: string;
  shortDescHy: string;
  type: 
    | 'theory' 
    | 'haber_form' 
    | 'participio' 
    | 'matching' 
    | 'first_action' 
    | 'sentence_builder' 
    | 'real_situations' 
    | 'habias_answers' 
    | 'self_answers' 
    | 'finish_situation' 
    | 'find_error' 
    | 'kid_schema';
  items?: ExerciseItem[];
  matchingPairs?: MatchingPair[];
  errorItems?: ErrorFindingItem[];
  ruleTipHy?: string;
}

export interface UserAnswersState {
  [exerciseKey: string]: any;
}

export interface UserScoreState {
  completedSections: number[];
  correctAnswersCount: number;
  totalAnsweredCount: number;
}
