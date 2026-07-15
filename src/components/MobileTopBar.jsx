import './MobileTopBar.css'

export default function MobileTopBar() {
  return (
    <div className="mobile-topbar">
      <a href="tel:+905304703099" className="mobile-topbar__btn mobile-topbar__btn--purple">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        Hemen Ara
      </a>
      <a
        href="https://maps.app.goo.gl/85gABzdkixyJsMxN6?g_st=ic"
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-topbar__btn mobile-topbar__btn--white"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Yol Tarifi Al
      </a>
    </div>
  )
}
