import { searchPortfolio } from './portfolioSearch'

export interface ChartSearchPreview {
  active: boolean
  query: string
  title: string
  summary: string
  milestoneLabels: string[]
}

export function getChartSearchPreview(
  input: string,
  matches = searchPortfolio(input),
): ChartSearchPreview {
  const query = input.trim()
  // Share the exact same ranked matches as cards and answers; never infer a
  // milestone from a similarly named skill or a decorative chart sample.
  const milestoneLabels = matches.active
    ? [
        ...new Set(
          matches.targets.flatMap((target) =>
            target.milestoneLabel ? [target.milestoneLabel] : [],
          ),
        ),
      ]
    : []
  const count = matches.targets.length
  let summary = `${count} search ${count === 1 ? 'result' : 'results'}`
  if (!matches.active) {
    summary = 'Portfolio information'
  } else if (!count && matches.skills.length) {
    summary = `${matches.skills.length} listed ${matches.skills.length === 1 ? 'skill' : 'skills'}`
  }
  return { active: !!query, query, title: query, summary, milestoneLabels }
}
