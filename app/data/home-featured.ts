// Which projects show in the Home page "Featured projects" section, and where.
// Two columns, top to bottom. Edit the slugs to change what is featured.
//
// - image:   which image field the card shows ('image' = featured image, 'thumbnail' = thumbnail)
// - hidden:  the card is in the page but hidden (util-hide), as it was in Webflow
// - ids:     Webflow interaction ids (data-w-id). Needed only while the Webflow runtime
//            runs the hover/scroll animations; delete them when GSAP replaces it.

export interface FeaturedItem {
  slug: string
  image?: 'image' | 'thumbnail'
  hidden?: boolean
  ids: { card?: string, wrap: string, img?: string }
}

export interface FeaturedColumn {
  side: 'left' | 'right'
  items: FeaturedItem[]
}

export const homeFeatured: FeaturedColumn[] = [
  {
    side: 'left',
    items: [
      { slug: 'project-elena', hidden: true, ids: { wrap: 'e3b9185e-bff3-0ed6-bde9-e6a10f2b5e71' } },
      { slug: 'the-wine-catcher', ids: { wrap: '8fa45ac9-8ad5-9338-6694-c8cfb178797b', img: '8fa45ac9-8ad5-9338-6694-c8cfb178797c' } },
      { slug: 'project-lewa-iwe-kitchen', ids: { wrap: 'ee19c4e7-89fb-ba16-66e1-d30e2c685d1c', img: 'ee19c4e7-89fb-ba16-66e1-d30e2c685d1d' } },
    ],
  },
  {
    side: 'right',
    items: [
      { slug: 'project-lewa-iwe-ii', hidden: true, ids: { wrap: '8669f2b1-4713-8d96-1af7-bc4758d99311', img: '8669f2b1-4713-8d96-1af7-bc4758d99312' } },
      { slug: 'project-bcl', ids: { wrap: '8669f2b1-4713-8d96-1af7-bc4758d9931c', img: '8669f2b1-4713-8d96-1af7-bc4758d9931d' } },
      { slug: 'oakmont-apartments', image: 'thumbnail', ids: { card: 'dbc2cc4b-0cfb-32c8-39ee-614f027ff2b7', wrap: 'dbc2cc4b-0cfb-32c8-39ee-614f027ff2b8', img: 'dbc2cc4b-0cfb-32c8-39ee-614f027ff2b9' } },
    ],
  },
]
