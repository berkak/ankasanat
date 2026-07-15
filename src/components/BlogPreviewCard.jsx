import { Link } from 'react-router-dom'
import { BLOG_YEAR } from '../constants/blog'

function CardActionIcon({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="14" height="14">
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="10 7 17 7 17 14" />
      </svg>
    </span>
  )
}

export default function BlogPreviewCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="home-blog__card home-blog__card--link"
      aria-label={`${post.title} blog yazısını oku`}
    >
      <div className="home-blog__card-media">
        {post.category && (
          <span className="home-blog__card-badge">{post.category}</span>
        )}
        <img
          src={post.cover}
          alt={post.coverAlt}
          loading="lazy"
          draggable={false}
        />
      </div>
      <div className="home-blog__card-body">
        <h3 className="home-blog__card-title">{post.title}</h3>
        <p className="home-blog__card-desc">{post.excerpt}</p>
        <span className="home-blog__card-date">{BLOG_YEAR}</span>
        <CardActionIcon className="home-blog__card-action" />
      </div>
    </Link>
  )
}
