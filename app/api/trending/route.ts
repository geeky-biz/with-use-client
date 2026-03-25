import { NextResponse } from 'next/server'
import trendingData from '@/data/trending.json'

const DELAY_MS = 300

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  return NextResponse.json(trendingData)
}
