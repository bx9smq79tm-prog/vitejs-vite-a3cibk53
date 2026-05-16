export type TileNode = {
  id: string
  title: string
  description?: string
  children?: TileNode[]
}

export const tileTree: TileNode[] = [
  {
    id: "music",
    title: "Music",
    description: "Albums, sound, sessions",
    children: [
      {
        id: "albums",
        title: "Albums",
        children: [
          { id: "album-1", title: "Dream Sequence" },
          { id: "album-2", title: "Ocean Memory" }
        ]
      },
      { id: "sessions", title: "Live Sessions" },
      { id: "sound", title: "Sound Design" }
    ]
  },
  {
    id: "visual",
    title: "Visual",
    description: "Photography, paintings, imagery",
    children: [
      { id: "photography", title: "Photography" },
      { id: "paintings", title: "Paintings" },
      { id: "stories", title: "Visual Stories" }
    ]
  },
  {
    id: "archive",
    title: "Archive",
    description: "Memories, timelines, collections",
    children: [
      { id: "timelines", title: "Timelines" },
      { id: "journeys", title: "Journeys" }
    ]
  },
  {
    id: "projects",
    title: "Projects",
    description: "Systems, infrastructure, experiments",
    children: [
      { id: "systems", title: "Creative Systems" },
      { id: "infrastructure", title: "Infrastructure" }
    ]
  }
]

// -----------------------------
// 🟣 SINGLE GLOBAL ENGINE (PROOF MODE)
// -----------------------------

class TileEngineClass {
  private listeners: ((result: TileNode[]) => void)[] = []

  subscribe(fn: (result: TileNode[]) => void) {
    console.log("🧠 TileEngine: subscriber attached")
    this.listeners.push(fn)
  }

  private emit(result: TileNode[]) {
    console.log("📡 TileEngine EMIT:", result.length, "items")
    this.listeners.forEach((fn) => fn(result))
  }

  search(query: string) {
    console.log("🔥 TileEngine SEARCH:", query)

    if (!query.trim()) {
      this.emit(tileTree)
      return
    }

    const results: TileNode[] = []

    const walk = (nodes: TileNode[]) => {
      for (const node of nodes) {
        if (
          node.title
            .toLowerCase()
            .includes(query.toLowerCase())
        ) {
          results.push(node)
        }

        if (node.children) {
          walk(node.children)
        }
      }
    }

    walk(tileTree)

    console.log("🔍 SEARCH RESULTS:", results.length)

    this.emit(results)
  }
}

export const TileEngine = new TileEngineClass()