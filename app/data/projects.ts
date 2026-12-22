// Projects, copied from the Webflow CMS "Projects" collection (13 items).
// This is now the one place to edit project text. Images live in public/assets/projects/<slug>/
// (run `pnpm images` once to download them from Webflow).

export type ProjectType = 'Residential' | 'Commercial' | 'Hospitality' | 'Art / Digital'

export interface Project {
  slug: string
  name: string
  /** Order used in the Webflow CMS */
  index: number
  type: ProjectType | null
  location: string | null
  /** ISO date, e.g. 2024-04-10 */
  date: string | null
  year: number | null
  /** CMS "Sort order" (portfolio shows lowest first, empty first) */
  sortOrder: number | null
  showInPortfolio: boolean
  /** Paragraphs of the project story */
  description: string[]
  /** The bullet list after "The key elements guiding the design were" */
  keyElements: string[]
  image: string | null
  thumbnail: string | null
  gallery: string[]
  video?: string
}

export const projects: Project[] = [
  {
    slug: "project-bcl",
    name: "Project BCL",
    index: 1,
    type: "Residential",
    location: "Nigeria",
    date: "2026-12-13",
    year: 2026,
    sortOrder: 15,
    showInPortfolio: true,
    description: ["Anchored by a low, generous merlot sectional, this living room pairs one bold focal color with a calm, grounded material palette. Every surrounding element is scaled back so the warmth of the seating takes center stage without visual clutter. Textured off-white plaster, fluted wood detailing, warm beige wall paneling, and a soft ivory area rug create a quiet architectural backdrop, complemented by a floating satin-lacquer media console topped in deep espresso and a cognac leather accent chair angled toward the conversation."],
    keyElements: ["Bold merlot sectional as the central anchor", "Textured off-white plaster and warm beige paneling", "Fluted wall slats and recessed linear ceiling lighting", "Floating taupe satin-lacquer media wall with espresso top"],
    image: "/assets/projects/project-bcl/b-2.png",
    thumbnail: null,
    gallery: ["/assets/projects/project-bcl/b-2.png", "/assets/projects/project-bcl/a-2.png", "/assets/projects/project-bcl/a-1.png", "/assets/projects/project-bcl/malee-lr-5.png", "/assets/projects/project-bcl/b-1.png"]
  },
  {
    slug: "oakmont-apartments",
    name: "Oakmont Apartments",
    index: 2,
    type: null,
    location: null,
    date: null,
    year: null,
    sortOrder: null,
    showInPortfolio: true,
    description: [],
    keyElements: [],
    image: "/assets/projects/oakmont-apartments/final-second-1.jpg",
    thumbnail: "/assets/projects/oakmont-apartments/final-first-1.jpg",
    gallery: []
  },
  {
    slug: "project-lewa-iwe-kitchen",
    name: "Project Lewa-Iwe Kitchen",
    index: 3,
    type: "Residential",
    location: "Lagos, Nigeria",
    date: "2022-12-14",
    year: 2022,
    sortOrder: 1,
    showInPortfolio: true,
    description: ["This modern kitchen design was crafted to create a stylish and functional space that embodies contemporary elegance. Key features include sleek glass cabinets that enhance the sense of openness and light, paired with a stunning kitchen island topped with luxurious marble. The island serves as both a preparation area and a casual dining spot, comfortably accommodating four guests. Thoughtful lighting design highlights the kitchen’s features, creating an inviting atmosphere perfect for both cooking and entertaining. This project showcases how modern elements can come together to create a cohesive and sophisticated culinary environment."],
    keyElements: [],
    image: "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-2.png",
    thumbnail: "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-2.png",
    gallery: ["/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-5.png", "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-6.png", "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-4.png", "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-1.png", "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-2.png", "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-7.png", "/assets/projects/project-lewa-iwe-kitchen/project-lewa-kitchen-3.png"]
  },
  {
    slug: "texas-home-renovation",
    name: "Texas Home Renovation",
    index: 4,
    type: "Residential",
    location: "Texas, U.S.A",
    date: "2020-10-15",
    year: 2020,
    sortOrder: 2,
    showInPortfolio: true,
    description: ["My client had an existing building which he needed to make adjustments to. The main problem they had was taking the original workshop design and giving the facade a make-over to look more like a home. The building was placed close to the site and and so the side of the building had to function as the front entrance of the house. I was tasked to model the original building on sketchup according to pictures sent and then come up with possible solutions to making the building look and feel more like a home. I started by getting as much details about the existing design so as to have an accurate 3d model. Once the model was done and approved, we proceeded to rendering and adding realistic materials and textures to the facade. I created realistic 3D images of the project on Lumion to give him a a better idea of how the building would look once constructed."],
    keyElements: [],
    image: "/assets/projects/texas-home-renovation/texas-renovation-5.png",
    thumbnail: "/assets/projects/texas-home-renovation/texas-renovation-5.png",
    gallery: ["/assets/projects/texas-home-renovation/texas-renovation-4.png", "/assets/projects/texas-home-renovation/texas-renovation-3.png", "/assets/projects/texas-home-renovation/texas-renovation-1.png", "/assets/projects/texas-home-renovation/texas-renovation-2.png", "/assets/projects/texas-home-renovation/texas-renovation-5.png", "/assets/projects/texas-home-renovation/texas-renovation-6.png"]
  },
  {
    slug: "the-wine-catcher",
    name: "The Wine Catcher",
    index: 5,
    type: "Commercial",
    location: "China",
    date: "2022-10-23",
    year: 2022,
    sortOrder: 3,
    showInPortfolio: true,
    description: ["A flagship store is the lead store in a retail chain acting as a showcase for the brand or retailer. Its job is to draw customers into the brand over and above making sales. The focus of the design was therefore centered around creating a unique and unforgettable identity of what the store is about. This will also serve as the base/foundation for other stores being built. My client needed a redesign of their current space. From introductory meetings and brainstorming, we decided to create a design that provides an opportunity for customers to experience the brand in an innovative and memorable way which will also raise brand awareness.", "With several design options given we were both able to conclude. We were both satisfied with the final outcome of the task, I also provided a few working drawings for the space and useful information on some of the materials used in the design"],
    keyElements: [],
    image: "/assets/projects/the-wine-catcher/wine-catcher-3.png",
    thumbnail: "/assets/projects/the-wine-catcher/wine-catcher-3.png",
    gallery: ["/assets/projects/the-wine-catcher/wine-catcher-1.png", "/assets/projects/the-wine-catcher/wine-catcher-2.png", "/assets/projects/the-wine-catcher/wine-catcher-3.png"]
  },
  {
    slug: "project-lewa-iwe-ii",
    name: "Project Lewa-Iwe II",
    index: 6,
    type: "Residential",
    location: "Lagos, Nigeria",
    date: "2022-09-08",
    year: 2022,
    sortOrder: 4,
    showInPortfolio: true,
    description: ["The real estate company sought to develop a series of design concepts to attract potential clients and investors. I was tasked with creating modern interior designs for key spaces, including the bedroom, kitchen, and living room/dining area. Each design emphasized a harmonious blend of colors and materials that exude elegance while fostering a sense of comfort. The goal was to present inviting environments that resonate with prospective buyers, showcasing the potential of the properties in a visually appealing manner."],
    keyElements: [],
    image: "/assets/projects/project-lewa-iwe-ii/project-lewaii-4.png",
    thumbnail: "/assets/projects/project-lewa-iwe-ii/project-lewaii-2.png",
    gallery: ["/assets/projects/project-lewa-iwe-ii/project-lewaii-1.png", "/assets/projects/project-lewa-iwe-ii/project-lewaii-3.png", "/assets/projects/project-lewa-iwe-ii/project-lewaii-2.png", "/assets/projects/project-lewa-iwe-ii/project-lewaii-4.png"]
  },
  {
    slug: "project-lewa-iwe",
    name: "Project Lewa-Iwe",
    index: 7,
    type: "Residential",
    location: "Lagos, Nigeria",
    date: "2022-08-21",
    year: 2022,
    sortOrder: 5,
    showInPortfolio: true,
    description: ["The real estate company sought to develop a series of design concepts to attract potential clients and investors. I was tasked with creating modern interior designs for key spaces, including the bedroom, kitchen, and living room/dining area. Each design emphasized a harmonious blend of colors and materials that exude elegance while fostering a sense of comfort. The goal was to present inviting environments that resonate with prospective buyers, showcasing the potential of the properties in a visually appealing manner."],
    keyElements: [],
    image: "/assets/projects/project-lewa-iwe/project-lewa-iwe-4.jpg",
    thumbnail: "/assets/projects/project-lewa-iwe/project-lewa-iwe-1.jpg",
    gallery: ["/assets/projects/project-lewa-iwe/project-lewa-iwe-2.jpg", "/assets/projects/project-lewa-iwe/project-lewa-iwe-4.jpg", "/assets/projects/project-lewa-iwe/project-lewa-iwe-6.jpg", "/assets/projects/project-lewa-iwe/project-lewa-iwe-3.jpg", "/assets/projects/project-lewa-iwe/project-lewa-iwe-1.jpg", "/assets/projects/project-lewa-iwe/project-lewa-iwe-5.jpg"]
  },
  {
    slug: "project-elena",
    name: "Project Elena",
    index: 8,
    type: "Residential",
    location: "Maryland, U.S.A",
    date: "2024-10-23",
    year: 2024,
    sortOrder: 6,
    showInPortfolio: true,
    description: ["The kitchen is often considered the heart of the home, and my client wanted to infuse their space with vibrant color while maintaining a sense of harmony. Tasked with designing cabinet options in blue and green shades, I embraced the challenge of balancing aesthetics with functionality. In a space where every element matters, the cabinets needed to be both visually striking and practical for everyday use. The goal was to create an inviting atmosphere that reflected the client's personality without overwhelming the room. This project highlighted the importance of thoughtful design choices, where each color and detail contributed to a cohesive and beautiful kitchen."],
    keyElements: [],
    image: "/assets/projects/project-elena/scene-4-1.png",
    thumbnail: null,
    gallery: ["/assets/projects/project-elena/scene-4-1.png", "/assets/projects/project-elena/scene-2.png", "/assets/projects/project-elena/scene-3.png", "/assets/projects/project-elena/scene-4.png"]
  },
  {
    slug: "project-rona",
    name: "Project Rona",
    index: 9,
    type: "Hospitality",
    location: "Anywhere",
    date: "2020-03-18",
    year: 2020,
    sortOrder: 7,
    showInPortfolio: true,
    description: [],
    keyElements: [],
    image: "/assets/projects/project-rona/villa1.jpg",
    thumbnail: "/assets/projects/project-rona/villa5.jpg",
    gallery: ["/assets/projects/project-rona/villa4.jpg", "/assets/projects/project-rona/villa2.jpg", "/assets/projects/project-rona/villa3.jpg", "/assets/projects/project-rona/villa1.jpg", "/assets/projects/project-rona/villa5.jpg"],
    video: "https://res.cloudinary.com/hbtdklni/video/upload/v1796700382/villa_animation.mp4"
  },
  {
    slug: "project-tropicana",
    name: "Project Tropicana",
    index: 10,
    type: "Residential",
    location: "Texas, U.S.A",
    date: "2024-04-10",
    year: 2024,
    sortOrder: 8,
    showInPortfolio: true,
    description: [],
    keyElements: [],
    image: "/assets/projects/project-tropicana/project-tropicana-3.jpg",
    thumbnail: "/assets/projects/project-tropicana/project-tropicana-1.jpg",
    gallery: ["/assets/projects/project-tropicana/project-tropicana-4.jpg", "/assets/projects/project-tropicana/project-tropicana-8.jpg", "/assets/projects/project-tropicana/project-tropicana-1.jpg", "/assets/projects/project-tropicana/project-tropicana-3.jpg", "/assets/projects/project-tropicana/project-tropicana-9.jpg", "/assets/projects/project-tropicana/project-tropicana-7.jpg", "/assets/projects/project-tropicana/project-tropicana-5.jpg"]
  },
  {
    slug: "project-elan",
    name: "Project Elan",
    index: 11,
    type: "Residential",
    location: "Canada",
    date: "2022-08-15",
    year: 2022,
    sortOrder: 10,
    showInPortfolio: true,
    description: ["Scandinavian design focuses on clean, simple lines, minimalism, and functionality without sacrificing beauty. My client believed in ‘less is more’ and needed to have that in their bedroom space. While furniture-filled rooms have loads of options to visually distract from the boring, benign, or broken, there’s a small margin for error in a minimalist space. The challenge of a minimalist design is that having less stuff means everything in the room needs to be both gorgeous and practical."],
    keyElements: ["Minimalist aesthetic", "Light, neutral colors", "Airy space filled with light", "Wood furniture and wood accents"],
    image: "/assets/projects/project-elan/project-elan-8.png",
    thumbnail: "/assets/projects/project-elan/project-elan-8.png",
    gallery: ["/assets/projects/project-elan/project-elan-6.png", "/assets/projects/project-elan/project-elan-5.png", "/assets/projects/project-elan/project-elan-8.png", "/assets/projects/project-elan/project-elan-7.png", "/assets/projects/project-elan/project-elan-9.png", "/assets/projects/project-elan/project-elan-3.png", "/assets/projects/project-elan/project-elan-4.png", "/assets/projects/project-elan/project-elan-1.png"]
  },
  {
    slug: "project-m4",
    name: "Project M4",
    index: 12,
    type: "Residential",
    location: null,
    date: null,
    year: null,
    sortOrder: 13,
    showInPortfolio: true,
    description: [],
    keyElements: [],
    image: "/assets/projects/project-m4/project-m4.jpg",
    thumbnail: "/assets/projects/project-m4/project-m4.jpg",
    gallery: ["/assets/projects/project-m4/project-m4.jpg"]
  },
  {
    slug: "project-kuch",
    name: "Project Kuch",
    index: 13,
    type: "Residential",
    location: "Lagos, Nigeria",
    date: "2024-04-10",
    year: 2024,
    sortOrder: 9,
    showInPortfolio: true,
    description: [],
    keyElements: [],
    image: "/assets/projects/project-kuch/3.jpg",
    thumbnail: "/assets/projects/project-kuch/1.jpg",
    gallery: ["/assets/projects/project-kuch/1.jpg", "/assets/projects/project-kuch/2.jpg", "/assets/projects/project-kuch/3.jpg"]
  },
]

export const getProject = (slug: string) => projects.find(p => p.slug === slug)
