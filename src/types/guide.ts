export type ThemeMode = 'dark' | 'light';
export type EditionMode = 'snes-us' | 'jp-pal';
export type GuideMode = 'completionist' | 'story';

export type RegionId = 'foresta' | 'aquaria' | 'fireburg' | 'windia' | 'endgame';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'battlefields'
  | 'armory-spells'
  | 'companions'
  | 'codex'
  | 'achievements'
  | 'notes';

export interface GuidePreferences {
  theme: ThemeMode;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeRegionFilter: RegionId | 'all';
  showOnlyMissablesAndKey: boolean;
}

export interface SyncConflict {
  ownerUid: string;
  authSeq: number;
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  category: 'gear' | 'spell' | 'key-item' | 'battlefield';
}

export interface BossGuide {
  name: string;
  spoilerAlias?: string;
  hp: string;
  partner?: string;
  weakness: string;
  statusThreats: string;
  strategy: string[];
}

export interface WalkthroughStop {
  id: string;
  order: number;
  regionId: RegionId;
  regionLabel: string;
  title: string;
  spoilerTitle?: string;
  partnerLabel?: string;
  cutoffWarning?: string;
  versionDelta?: { snesUs: string; jpPal: string };
  summary: string;
  steps: string[];
  pickups: StopPickup[];
  boss?: BossGuide;
  inlineEnemies: string[];
  storyModeEssential: boolean;
}

export interface BattlefieldEntry {
  id: string;
  number: number;
  regionId: RegionId;
  regionLabel: string;
  location: string;
  waves: number;
  enemies: string;
  reward: string;
  rewardType: 'unique' | 'exp' | 'gp';
  tip?: string;
}

export interface WeaponEntry {
  id: string;
  family: 'Sword' | 'Axe' | 'Claw' | 'Bomb';
  name: string;
  basePower: string;
  effects: string;
  fieldAction: string;
  location: string;
  missableNote?: string;
}

export interface ArmorEntry {
  id: string;
  slot: 'Armor' | 'Helm' | 'Shield' | 'Accessory';
  name: string;
  def: number;
  statBonuses: string;
  protections: string;
  location: string;
  missableNote?: string;
}

export interface SpellEntry {
  id: string;
  school: 'White' | 'Black' | 'Wizard';
  name: string;
  power: string;
  effect: string;
  location: string;
  versionNote?: string;
  missable?: boolean;
}

export interface CompanionStintEntry {
  id: string;
  order: number;
  name: string;
  jpName: string;
  stintLabel: string;
  levelAndHp: string;
  joinTrigger: string;
  leaveTrigger: string;
  equipment: string;
  spellsAndCharges: string;
  tacticalNote: string;
}

export interface KeyItemEntry {
  id: string;
  category: 'Focus Coin' | 'Warp Crest' | 'Story Key';
  name: string;
  location: string;
  useAndDestination: string;
}

export type BestiaryCategory =
  | 'Regular Monster'
  | 'Sub-Boss'
  | 'Vile Four'
  | 'Doom Castle Counterpart'
  | 'Final Boss';

export interface BossBestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: BestiaryCategory;
  location: string;
  hp: string;
  expAndGp: string;
  weakness: string;
  immunities: string;
  statusThreats: string;
  tactics: string;
}

export interface VersionDiffEntry {
  id: string;
  edition: string;
  release: string;
  keyDifferences: string;
}

export interface RaChallengeEntry {
  id: string;
  name: string;
  points: number;
  missable: boolean;
  requirement: string;
  strategyAndSaveBranch: string;
}
