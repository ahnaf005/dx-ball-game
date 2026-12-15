export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface Vector {
  x: number
  y: number
}

export interface Circle {
  x: number
  y: number
  radius: number
}

export interface Paddle extends Rect {
  speed: number
}

export interface Ball extends Circle {
  vx: number
  vy: number
  maxSpeed: number
}

export interface Brick extends Rect {
  id: string
  row: number
  column: number
  destroyed: boolean
  points: number
}

export interface GameState {
  score: number
  lives: number
  isGameOver: boolean
  levelCleared: boolean
  roundActive: boolean
  scoreSubmitted: boolean
  paddle: Paddle
  ball: Ball
  bricks: Brick[]
}

export interface CollisionHit {
  normal: Vector
  overlap: number
  axis: 'left' | 'right' | 'top' | 'bottom' | 'x' | 'y'
}

export interface BrickColor {
  light: string
  dark: string
}

export interface Star {
  x: number
  y: number
  radius: number
  alpha: number
  color: string
}
