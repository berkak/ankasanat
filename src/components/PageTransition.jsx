import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import {
  enableManualScrollRestoration,
  getScrollPosition,
  restoreScrollPosition,
  saveScrollPosition,
} from '../utils/scrollRestoration'
import './PageTransition.css'

const EXIT_MS = 320
const ENTER_MS = 420

function isRouteChange(current, next) {
  return (
    current.pathname !== next.pathname ||
    current.search !== next.search
  )
}

function applyScrollAfterNavigation(navigationType, locationKey) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (navigationType === 'POP' && getScrollPosition(locationKey) != null) {
        restoreScrollPosition(locationKey)
        return
      }
      window.scrollTo(0, 0)
    })
  })
}

export default function PageTransition() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const navigationTypeRef = useRef(navigationType)
  const [renderLocation, setRenderLocation] = useState(location)
  const [phase, setPhase] = useState('idle')
  const pendingRef = useRef(null)

  useEffect(() => {
    enableManualScrollRestoration()
  }, [])

  useEffect(() => {
    navigationTypeRef.current = navigationType
  }, [navigationType])

  useEffect(() => {
    if (!isRouteChange(renderLocation, location)) {
      if (location.hash !== renderLocation.hash) {
        setRenderLocation(location)
      }
      return
    }

    pendingRef.current = location
    if (phase === 'idle') {
      saveScrollPosition(renderLocation.key, window.scrollY)
      setPhase('exiting')
    }
  }, [location, renderLocation, phase])

  useEffect(() => {
    if (phase !== 'exiting') return undefined

    const timer = window.setTimeout(() => {
      const nextLocation = pendingRef.current ?? location
      setRenderLocation(nextLocation)
      pendingRef.current = null
      applyScrollAfterNavigation(navigationTypeRef.current, nextLocation.key)
      setPhase('entering')
    }, EXIT_MS)

    return () => window.clearTimeout(timer)
  }, [phase, location])

  useEffect(() => {
    if (phase !== 'entering') return undefined

    const timer = window.setTimeout(() => {
      setPhase('idle')
    }, ENTER_MS)

    return () => window.clearTimeout(timer)
  }, [phase])

  const className = [
    'page-transition',
    phase === 'exiting' && 'page-transition--exit',
    phase === 'entering' && 'page-transition--enter',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className}>
      <Outlet key={renderLocation.key} />
    </div>
  )
}
