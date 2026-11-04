CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(100) DEFAULT 'Admin',
    category VARCHAR(100) DEFAULT 'General',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO posts (title, content, author, category)
VALUES
(
    'Welcome to My Blog',
    'This is our first blog post using React, Node.js and PostgreSQL.',
    'Admin',
    'Technology'
),
(
    'Understanding Kubernetes',
    'Learn how Kubernetes manages containerized applications.',
    'Admin',
    'DevOps'
);
