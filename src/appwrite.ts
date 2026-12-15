import { Client, Databases, ID, Query, type Models } from 'appwrite'

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID?.trim() ?? ''
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID?.trim() ?? ''
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID?.trim() ?? ''
const ENDPOINT = 'https://fra.cloud.appwrite.io/v1'

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID)
const database = new Databases(client)

type ScoreDocument = Models.Document & {
  player_name: string
  score: number
}

export interface ScoreEntry {
  id: string
  playerName: string
  score: number
}

const ensureConfig = (): void => {
  if (!PROJECT_ID || !DATABASE_ID || !COLLECTION_ID) {
    throw new Error('Missing Appwrite configuration.')
  }
}

const toEntry = (document: ScoreDocument): ScoreEntry => ({
  id: document.$id,
  playerName: document.player_name,
  score: document.score,
})

export const saveScore = async (playerName: string, score: number): Promise<ScoreEntry> => {
  ensureConfig()

  const trimmedName = playerName.trim()
  const numericScore = Math.max(0, Math.round(Number(score) || 0))

  if (!trimmedName) {
    throw new Error('Player name is required.')
  }

  const result = await database.createDocument<ScoreDocument>(
    DATABASE_ID,
    COLLECTION_ID,
    ID.unique(),
    {
      player_name: trimmedName,
      score: numericScore,
    },
  )

  return toEntry(result)
}

export const getTopScores = async (limit = 3): Promise<ScoreEntry[]> => {
  ensureConfig()

  const result = await database.listDocuments<ScoreDocument>(DATABASE_ID, COLLECTION_ID, [
    Query.orderDesc('score'),
    Query.limit(limit),
  ])

  return result.documents.map(toEntry)
}
