import { useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  Filter,
  Search,
  X,
} from "lucide-react";

type Post = {
  id: number;
  title: string;
  category: "Engineering" | "Design" | "AI Ops" | "Delivery";
  date: string;
  readTime: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  body: string;
};

const posts: Post[] = [
  {
    id: 1,
    title: "How a Lead Agent turns vague goals into shippable work",
    category: "Delivery",
    date: "Jun 28, 2026",
    readTime: "5 min",
    excerpt:
      "A practical walkthrough of planning, ownership, and acceptance gates for multi-agent delivery.",
    cover: "/covers/lead-agent.jpg",
    coverAlt: "Team planning around a desk with notebooks and laptops.",
    body:
      "The Lead Agent starts by making uncertainty visible: goal, constraints, owners, and acceptance checks. Once the plan is stable, specialist agents can work in parallel without losing the thread.",
  },
  {
    id: 2,
    title: "Designing a calm engineering blog that still feels alive",
    category: "Design",
    date: "Jun 25, 2026",
    readTime: "4 min",
    excerpt:
      "Readable density, useful contrast, and article previews that help readers choose their next step.",
    cover: "/covers/design-blog.jpg",
    coverAlt: "Modern workspace with desks, screens, and warm daylight.",
    body:
      "A working blog does not need a billboard. It needs clear hierarchy, quick scanning, durable spacing, and interactions that help readers move through the content without friction.",
  },
  {
    id: 3,
    title: "QA as the final editor of product behavior",
    category: "Engineering",
    date: "Jun 22, 2026",
    readTime: "6 min",
    excerpt:
      "A testing pass should prove the story users experience, not just the commands that happened to run.",
    cover: "/covers/qa-workflow.jpg",
    coverAlt: "Laptop showing development work beside a notebook.",
    body:
      "Good QA checks the workflow, the boundaries, and the evidence. For a blog, that means build output, responsive rendering, interactive filters, and a clear path to recover from empty search states.",
  },
  {
    id: 4,
    title: "Troubleshooting the handoff between humans and agents",
    category: "AI Ops",
    date: "Jun 18, 2026",
    readTime: "7 min",
    excerpt:
      "The fastest fixes come from crisp symptoms, scoped logs, and a shared definition of done.",
    cover: "/covers/troubleshooting.jpg",
    coverAlt: "Circuit board closeup representing debugging and systems work.",
    body:
      "Troubleshooting is not just patching errors. It is preserving context, narrowing the failure, and handing back a fix with proof that the specific failure mode is gone.",
  },
];

const categories = ["All", "Delivery", "Engineering", "Design", "AI Ops"] as const;

function App() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const searchable = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 || searchable.includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Primary">
        <a className="brand" href="#top" aria-label="Field Notes home">
          <BookOpen aria-hidden="true" size={22} />
          <span>Field Notes</span>
        </a>
        <div className="topbar-links" aria-label="Sections">
          <a href="#latest">Latest</a>
          <a href="#topics">Topics</a>
          <a href="#editorial">Editorial</a>
        </div>
      </nav>

      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="eyebrow">Qoder Experts smoke test</p>
          <h1>Readable notes for teams shipping with agents.</h1>
          <p className="intro-text">
            A compact blog surface for checking planning, implementation, review,
            QA, UI operation, and troubleshooting roles in one visible workflow.
          </p>
        </div>
        <aside className="editorial-strip" id="editorial" aria-label="Editorial stats">
          <div>
            <span className="metric">4</span>
            <span className="metric-label">articles</span>
          </div>
          <div>
            <span className="metric">5</span>
            <span className="metric-label">topics</span>
          </div>
          <div>
            <span className="metric">2</span>
            <span className="metric-label">checks</span>
          </div>
        </aside>
      </section>

      <section className="controls" id="topics" aria-label="Blog filters">
        <label className="search-field">
          <Search aria-hidden="true" size={18} />
          <span className="sr-only">Search articles</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            type="search"
          />
        </label>

        <div className="category-row" aria-label="Category filters">
          <Filter aria-hidden="true" size={18} />
          {categories.map((category) => (
            <button
              className={category === activeCategory ? "active" : ""}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="post-grid" id="latest" aria-label="Latest articles">
        {filteredPosts.map((post) => (
          <article className="post-card" key={post.id}>
            <img src={post.cover} alt={post.coverAlt} />
            <div className="post-content">
              <span className="category">{post.category}</span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="post-meta" aria-label="Article metadata">
                <span>
                  <CalendarDays aria-hidden="true" size={16} />
                  {post.date}
                </span>
                <span>
                  <Clock3 aria-hidden="true" size={16} />
                  {post.readTime}
                </span>
              </div>
              <button
                className="read-button"
                onClick={() => setSelectedPost(post)}
                type="button"
              >
                Read preview
              </button>
            </div>
          </article>
        ))}
      </section>

      {filteredPosts.length === 0 && (
        <section className="empty-state" aria-live="polite">
          <h2>No articles matched</h2>
          <p>Try a broader search or switch back to all topics.</p>
          <button
            onClick={() => {
              setActiveCategory("All");
              setQuery("");
            }}
            type="button"
          >
            Reset filters
          </button>
        </section>
      )}

      {selectedPost && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedPost(null)}
          role="presentation"
        >
          <article
            aria-label={`${selectedPost.title} preview`}
            aria-modal="true"
            className="preview-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button
              aria-label="Close preview"
              className="close-button"
              onClick={() => setSelectedPost(null)}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
            <img src={selectedPost.cover} alt={selectedPost.coverAlt} />
            <div className="modal-copy">
              <span className="category">{selectedPost.category}</span>
              <h2>{selectedPost.title}</h2>
              <p>{selectedPost.body}</p>
              <div className="post-meta">
                <span>
                  <CalendarDays aria-hidden="true" size={16} />
                  {selectedPost.date}
                </span>
                <span>
                  <Clock3 aria-hidden="true" size={16} />
                  {selectedPost.readTime}
                </span>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

export default App;
