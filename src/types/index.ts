export type SprintPhase =
  | 'Phase 1: Playwright Basics, Locators & Interactions'
  | 'Phase 2: Debugging, Network Mocking & API Tests'
  | 'Phase 3: Authentication, Page Object Model & TypeScript'
  | 'Phase 4: Custom Fixtures, CI/CD & Junior Live Coding';

export interface ChecklistTopic {
  title: string;
  details: string;
  codeSnippet?: string;
  interviewTip?: string;
}

export interface DayPlan {
  dayNumber: number;
  title: string;
  subtitle: string;
  phase: SprintPhase;
  estimatedHours: number;
  objectives: ChecklistTopic[];
  deepDiveContent: {
    summary: string;
    keyConcepts: {
      title: string;
      explanation: string;
      codeSnippet?: string;
    }[];
    commonMistakes: string[];
    practiceTasks: string[];
    interviewQuestionsHighlighted: string[];
    suggestedChallengeId?: string;
    suggestedChallengeIds?: string[];
    sourceMaterials?: { title: string; url?: string; description: string }[];
  };
  suggestedChallengeId?: string;
  suggestedChallengeIds?: string[];
  suggestedQuestionCategory?: QuestionCategory;
}

export type QuestionCategory =
  | 'basics'
  | 'locators'
  | 'assertions'
  | 'debugging'
  | 'network'
  | 'auth'
  | 'pom'
  | 'cicd';

export interface InterviewQuestion {
  id: string;
  category: QuestionCategory;
  categoryLabel: string;
  level: 'Junior' | 'Mid';
  sprintDay: number;
  sprintDayTitle: string;
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  codeExample?: string;
  recruiterTraps: string[];
  careerPerspective: string;
  tags: string[];
}

export interface ChallengeValidationRule {
  id: string;
  label: string;
  check: (code: string) => { passed: boolean; feedback: string };
}

export interface CodingChallenge {
  id: string;
  title: string;
  category: string;
  level: 'Junior' | 'Mid';
  sprintDay: number;
  sprintDayTitle: string;
  estimatedTimeMinutes: number;
  description: string;
  interviewContext: string;
  requirements: string[];
  starterCode: string;
  solutionCode: string;
  solutionExplanation: string;
  validationRules: ChallengeValidationRule[];
}

export interface UserProgress {
  completedDays: number[];
  checklistItems: Record<string, boolean>;
  masteredQuestions: string[];
  bookmarkedQuestions: string[];
  solvedChallenges: string[];
  userCodeSnippets: Record<string, string>;
  lastActiveTab: 'roadmap' | 'questions' | 'coding' | 'mock' | 'cheatsheet';
}

/** Optional YouTube video attached to a day (portal "Day videos" table). */
export interface DayVideo {
  title: string;
  youtubeId: string;
  minutes?: number | null;
  description?: string | null;
}

/** Set by the portal: locked = day not in the learner's demo; videos = optional day videos. */
export interface DayPlan {
  locked?: boolean;
  videos?: DayVideo[];
}