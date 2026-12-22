import { projects, getProject, type Project } from '~/data/projects'
import { homeFeatured } from '~/data/home-featured'

/** Projects per page on /portfolio (the Webflow list was set to 8). */
export const PORTFOLIO_PER_PAGE = 8

/** Portfolio order: CMS "Sort order" ascending, projects with no sort order first. */
export function usePortfolioProjects(perPage = PORTFOLIO_PER_PAGE, page = 1): Project[] {
  const sorted = projects
    .filter(p => p.showInPortfolio)
    .sort((a, b) => (a.sortOrder ?? -Infinity) - (b.sortOrder ?? -Infinity))
  return sorted.slice((page - 1) * perPage, page * perPage)
}

/** Home "Featured projects" columns with each slug resolved to its project. */
export function useHomeFeatured() {
  return homeFeatured.map(col => ({
    side: col.side,
    items: col.items.map(item => ({ ...item, project: getProject(item.slug)! })),
  }))
}
