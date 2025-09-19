export interface HorseViewModel {
  id: number;
  name: string;
  color: string;
  condition: number;
}

export interface LanePosition {
  horseId: number;
  progress: number;
}

export interface AnimationFrame {
  lanePositions: LanePosition[];
}
