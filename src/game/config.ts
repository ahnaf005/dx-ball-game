import type { BrickColor, Star } from './types'

export const CANVAS_WIDTH = 900
export const CANVAS_HEIGHT = 540

export const PADDLE_WIDTH = 140
export const PADDLE_HEIGHT = 18
export const PADDLE_SPEED = 560

export const BALL_RADIUS = 9
export const BALL_SPEED = 360
export const BALL_MAX_SPEED = 560

export const BRICK_COLUMNS = 10
export const BRICK_ROWS = 6
export const BRICK_WIDTH = 74
export const BRICK_HEIGHT = 24
export const BRICK_GAP = 10
export const BRICK_OFFSET_TOP = 72
export const BRICK_OFFSET_LEFT = 45

export const INITIAL_LIVES = 3

export const BRICK_COLORS: readonly BrickColor[] = [
  { light: '#fb7185', dark: '#e11d48' },
  { light: '#f97316', dark: '#ea580c' },
  { light: '#facc15', dark: '#ca8a04' },
  { light: '#4ade80', dark: '#16a34a' },
  { light: '#38bdf8', dark: '#0284c7' },
  { light: '#a78bfa', dark: '#7c3aed' },
]

export const BACKGROUND_STARS: readonly Star[] = [
  { x: 90, y: 60, radius: 1.6, alpha: 0.6, color: '#f8fafc' },
  { x: 188, y: 112, radius: 2.1, alpha: 0.45, color: '#93c5fd' },
  { x: 322, y: 84, radius: 1.4, alpha: 0.4, color: '#fde68a' },
  { x: 452, y: 45, radius: 2.2, alpha: 0.3, color: '#ffffff' },
  { x: 615, y: 100, radius: 1.5, alpha: 0.5, color: '#fda4af' },
  { x: 742, y: 58, radius: 1.9, alpha: 0.55, color: '#f8fafc' },
  { x: 810, y: 120, radius: 1.4, alpha: 0.4, color: '#bfdbfe' },
]
