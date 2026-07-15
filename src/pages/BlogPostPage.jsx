import { useEffect } from 'react'
import { Link, useParams, Navigate, useNavigationType } from 'react-router-dom'
import { getBlogPost, BLOG_YEAR } from '../constants/blog'
import { getBlogContent } from '../content/blog'
import { updatePageSeo } from '../utils/seo'
import { SITE_URL } from '../constants/seo'
import BlogArticleSchema from '../components/BlogArticleSchema'
import './BlogPostPage.css'

export default function BlogPostPage() {
  const { slug } = useParams()
  const navigationType = useNavigationType()
  const post = getBlogPost(slug)
  const content = getBlogContent(slug)

  useEffect(() => {
    if (!post) return
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
    }
    updatePageSeo({
      title: post.metaTitle,
      description: post.metaDescription,
      path: `/blog/${post.slug}`,
      image: `${SITE_URL}${post.cover}`,
    })
  }, [post, navigationType])

  if (!post || !content) {
    return <Navigate to="/blog" replace />
  }

  const ArticleComponent = content.Component

  return (
    <div className="blog-post">
      <BlogArticleSchema post={post} faqs={content.faqs} />

      <header className="blog-post__hero">
        <img
          className="blog-post__hero-img"
          src={post.cover}
          alt={post.coverAlt}
          width="1200"
          height="675"
        />
        <div className="blog-post__hero-overlay" />
        <div className="blog-post__hero-content container">
          <Link to="/blog" className="blog-post__back">
            ← Blog
          </Link>
          <h1 className="blog-post__title">{post.title}</h1>
          <div className="blog-post__meta">
            <time dateTime="2026">{BLOG_YEAR}</time>
          </div>
        </div>
      </header>

      <div className="blog-post__body container">
        <aside className="blog-post__toc">
          <p className="blog-post__toc-label">İçindekiler</p>
          <nav aria-label="İçindekiler">
            <ol className="blog-post__toc-list">
              {content.toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="blog-post__article">
          <ArticleComponent />
        </div>
      </div>
    </div>
  )
}
