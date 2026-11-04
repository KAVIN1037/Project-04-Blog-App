import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("Loading blog posts...");

  useEffect(() => {
    fetch("/api/posts")
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setStatus("");
      })
      .catch(() => {
        setStatus("Connecting to Blog API...");
      });
  }, []);

  return (
    <div className="app">
      <header className="navbar">
        <h1>MyBlog</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#posts">Articles</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <p className="eyebrow">WELCOME TO MY BLOG</p>
          <h2>Ideas, Stories & Inspiration</h2>
          <p>Discover useful articles, technology stories and fresh ideas.</p>
        </section>

        <section id="posts" className="posts-section">
          <h2>Latest Articles</h2>
          {status && <p className="status">{status}</p>}

          <div className="posts">
            {posts.map((post) => (
              <article className="post-card" key={post.id}>
                <span className="category">{post.category || "BLOG"}</span>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                <small>By {post.author || "Admin"}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about">
          <h2>About MyBlog</h2>
          <p>A simple three-tier blog application powered by React, Node.js and PostgreSQL.</p>
        </section>
      </main>

      <footer>© 2026 MyBlog. Built with React and Kubernetes.</footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
