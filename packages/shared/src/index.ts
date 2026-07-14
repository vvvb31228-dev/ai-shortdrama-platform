// AI短剧漫剧平台 - 共享类型定义

export interface StoryIdea {
  title?: string;
  logline: string;
  genre: string;
  tone?: string;
}

export interface Character {
  id: string;
  name: string;
  age?: number;
  gender: string;
  appearance: string;
  personality: string;
  backstory?: string;
  portraitUrl?: string;
  frontViewUrl?: string;
  sideViewUrl?: string;
  backViewUrl?: string;
  voiceType?: string;
  voiceUrl?: string;
}

export interface Scene {
  id: string;
  idx: number;
  title: string;
  location: string;
  timeOfDay: string;
  description: string;
  characters: string[];
}

export interface StoryboardShot {
  idx: number;
  sceneId: string;
  visualDesc: string;
  motionDesc: string;
  audioDesc: string;
  cameraAngle?: string;
  firstFrameUrl?: string;
  gridImageUrl?: string;
  videoUrl?: string;
  status: 'pending' | 'generating' | 'completed' | 'failed';
}

export interface Project {
  id: string;
  title: string;
  idea: string;
  genre: string;
  tone: string;
  characters: Character[];
  scenes: Scene[];
  storyboard: StoryboardShot[];
  status: string;
  createdAt: string;
  updatedAt: string;
  finalVideoUrl?: string;
}

export interface GenerateRequest {
  idea: string;
  userRequirement?: string;
  style?: string;
  mode: 'idea2video' | 'script2video' | 'comic2video';
  script?: string;
}

export interface JobStatus {
  jobId: string;
  status: 'running' | 'completed' | 'failed';
  progress: number;
  currentMessage: string;
  currentStage: string;
  videoUrl?: string;
  error?: string;
  logs: ProgressLog[];
}

export interface ProgressLog {
  stage: string;
  message: string;
  progress: number;
  timestamp: string;
}
