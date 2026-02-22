
export enum AirdropStatus {
  ACTIVE = 'Active',
  UPCOMING = 'Upcoming',
  ENDED = 'Ended'
}

export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface SocialLinks {
  website: string;
  twitter: string;
  discord: string;
}

export interface Airdrop {
  id: string;
  slug: string;
  name: string;
  logo: string;
  category: string;
  status: AirdropStatus;
  featured: boolean;
  description: string;
  reward: string;
  endDate: string;
  difficulty: Difficulty;
  participants: string;
  longDescription: string;
  howToParticipate: string[];
  totalFundsRaised: string;
  socials: SocialLinks;
}
