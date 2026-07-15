import { Link } from 'react-router-dom'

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

export default function ServiceCard({ item, variant = 'home' }) {
  const prefix = variant === 'page' ? 'services-page' : 'services'
  const TitleTag = variant === 'page' ? 'h3' : 'h4'

  const content = (
    <>
      <div className={`${prefix}__card-image`}>
        {item.image && (
          <img src={item.image} alt={item.name} loading="lazy" draggable={false} />
        )}
      </div>
      <div className={`${prefix}__card-body`}>
        <TitleTag className={`${prefix}__card-title`}>{item.name}</TitleTag>
        <p className={`${prefix}__card-desc`}>{item.description}</p>
        {item.blogSlug && <CardActionIcon className={`${prefix}__card-action`} />}
      </div>
    </>
  )

  if (item.blogSlug) {
    return (
      <Link
        to={`/blog/${item.blogSlug}`}
        className={`${prefix}__card ${prefix}__card--link`}
        aria-label={`${item.name} blog yazısını oku`}
      >
        {content}
      </Link>
    )
  }

  return <article className={`${prefix}__card`}>{content}</article>
}
