"use client";

const POSTS = [
  {
    img: "/glint/project1.png",
    category: "Laravel",
    date: "May 15, 2025",
    title: "Building Scalable SaaS with Laravel & Next.js",
    excerpt: "A deep dive into architecting multi-tenant SaaS platforms using Laravel for the backend and Next.js for the frontend.",
  },
  {
    img: "/glint/project2.png",
    category: "React",
    date: "Apr 22, 2025",
    title: "Advanced State Management in React Apps",
    excerpt: "Exploring Zustand, Context API, and when to use each pattern in large-scale React applications.",
  },
  {
    img: "/glint/project3.png",
    category: "Database",
    date: "Mar 10, 2025",
    title: "PostgreSQL Performance Tips for Web Developers",
    excerpt: "Practical indexing strategies, query optimization, and connection pooling for high-traffic web applications.",
  },
];

export default function Blog() {
  return (
    <section
      id="blog"
      style={{ background: "#0B0D0E", padding: "120px 0", overflow: "hidden" }}
    >
      <div className="glint-container">

        {/* Section heading */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end"
          style={{ marginBottom: "60px" }}
        >
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">latest blog</strong>
            <small>MY BLOG</small>
            <h2>
              Latest <span>Articles</span>
            </h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end" }}>
            <p>
              Thoughts on web development, best practices, and the technologies I use every day.
            </p>
          </div>
        </div>

        {/* Blog cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POSTS.map((post, i) => (
            <div key={i} className="single-blog">
              {/* Image */}
              <div className="single-blog-img" style={{ position: "relative" }}>
                <img
                  src={post.img}
                  alt={post.title}
                  style={{ height: "250px", width: "100%", objectFit: "cover", display: "block" }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    padding: "0 0 12px 20px",
                  }}
                >
                  <span className="blog-banner">{post.category}</span>
                </div>
              </div>

              {/* Description box */}
              <div className="blog-description">
                <h6>{post.date}</h6>
                <a
                  href="#"
                  onClick={e => e.preventDefault()}
                >
                  {post.title}
                </a>
                <p>{post.excerpt}</p>
                <div style={{ marginTop: "20px" }}>
                  <a
                    href="#"
                    onClick={e => e.preventDefault()}
                    className="readmore-btn"
                  >
                    Read More <i style={{ paddingRight: "5px" }}>→</i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
