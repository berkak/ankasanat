import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img src="/logo.png" alt="Anka Sanat" className="footer__logo" />
        <p className="footer__slogan">
          <span className="footer__quote">"</span>
          Kendini Yeniden Yarat
          <span className="footer__quote">"</span>
        </p>
        <nav className="footer__legal" aria-label="Yasal bağlantılar">
          <Link to="/gizlilik-politikasi">Gizlilik Politikası</Link>
          <span aria-hidden="true">·</span>
          <Link to="/gizlilik-politikasi#kullanim-kosullari">Kullanım Koşulları</Link>
        </nav>
        <p className="footer__copy">
          © {new Date().getFullYear()} Anka Sanat Kadın Kuaförü — Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  )
}
