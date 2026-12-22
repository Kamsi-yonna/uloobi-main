import { projects, getProject } from '~/data/projects'
import { homeFeatured } from '~/data/home-featured'

/** Projects per page on /portfolio. */
export const PORTFOLIO_PER_PAGE = 8

/** Portfolio order: CMS "Sort order" ascending, projects with no sort order first. */
export function usePortfolioPages(perPage = PORTFOLIO_PER_PAGE) {
  const all = projects
    .filter(p => p.showInPortfolio)
    .sort((a, b) => (a.sortOrder ?? -Infinity) - (b.sortOrder ?? -Infinity))
  return {
    pages: Math.max(1, Math.ceil(all.length / perPage)),
    forPage: (n: number) => all.slice((n - 1) * perPage, n * perPage),
  }
}

/** Home "Featured projects" columns with each slug resolved to its project. */
export function useHomeFeatured() {
  return homeFeatured.map(col => ({
    side: col.side,
    items: col.items.map(item => ({ ...item, project: getProject(item.slug)! })),
  }))
}
