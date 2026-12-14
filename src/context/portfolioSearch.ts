import { createContext, useContext } from 'react'
import type { AIQueryResult } from '../utils/aiAssistant'
import type { PortfolioMatches } from '../utils/portfolioSearch'
import type { ChartSearchPreview } from '../utils/chartSearch'
import type { SearchPhase } from '../utils/searchPresentation'

export interface PortfolioSearchState {
  query: string
  matches: PortfolioMatches
  chartSearch: ChartSearchPreview
  result: AIQueryResult | null
  isLoading: boolean
  loadingPhase: SearchPhase
  submissionId: number
  updateQuery: (query: string) => void
  submitQuery: (query?: string) => void
  clearSearch: () => void
}

export const PortfolioSearchContext = createContext<PortfolioSearchState | null>(null)

export function usePortfolioSearch() {
  const context = useContext(PortfolioSearchContext)
  if (!context) throw new Error('Portfolio search requires its provider')
  return context
}
