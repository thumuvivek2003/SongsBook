import { FaHeart, FaStar } from 'react-icons/fa6';
import { SITE } from '../../config/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__rule" aria-hidden="true">
        <FaStar />
      </div>
      <p className="footer__made">
        Developed with <FaHeart className="footer__heart" role="img" aria-label="love" />
      </p>
      <p className="footer__praise">
        {SITE.dedication.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <p className="footer__copy">
        © {SITE.copyrightYear} {SITE.name}
      </p>
    </footer>
  );
}
