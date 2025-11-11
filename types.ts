
export enum HealthStatus {
  Healthy = 'Healthy',
  NeedsAttention = 'Needs Attention',
  Sick = 'Sick',
}

export interface PlantAnalysis {
  plantName: string;
  healthStatus: HealthStatus;
  problem: string;
  remedy: string;
  preventiveTip: string;
}
