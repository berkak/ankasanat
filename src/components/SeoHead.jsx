import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PAGE_SEO } from '../constants/seo'
import { getBlogPost } from '../constants/blog'
import { updatePageSeo } from '../utils/seo'

const ROUTE_SEO = {
  '/': PAGE_SEO.home,
  '/hakkimizda': PAGE_SEO.about,
  '/hizmetlerimiz': PAGE_SEO.services,
  '/blog': PAGE_SEO.blog,
  '/gizlilik-politikasi': PAGE_SEO.legal,
}

export default function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const blogMatch = pathname.match(/^\/blog\/([^/]+)$/)
    if (blogMatch) {
      const post = getBlogPost(blogMatch[1])
      if (post) return
    }

    const seo = ROUTE_SEO[pathname] ?? PAGE_SEO.home
    updatePageSeo(seo)
  }, [pathname])

  return null
}
