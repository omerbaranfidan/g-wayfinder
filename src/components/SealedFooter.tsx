import { UI_COPY } from '../data/i18n';
import { GITHUB_REPO_URL, LAST_VERIFIED_DATE, LINKEDIN_PROFILE_URL } from '../data/meta';
import type { Lang } from '../types/catalog';
import { PixelSealMark } from './PixelSeal';

export function SealedBadge({ floating = false }: { floating?: boolean }) {
  return (
    <a
      className={`sbb-badge ${floating ? 'sbb-floating' : ''}`}
      href={LINKEDIN_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="sealed by baran — LinkedIn"
      title="sealed by baran · LinkedIn"
    >
      <PixelSealMark />
      <span>sealed by baran</span>
    </a>
  );
}

export function SealedFooter({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang];

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          <p className="footer-disclaimer">{copy.footerDisclaimer}</p>
          <div className="footer-links">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {copy.footerContribute}
            </a>
            <span>
              {copy.footerVerified}: {LAST_VERIFIED_DATE}
            </span>
            <span>{copy.footerBuiltBy}</span>
          </div>
        </div>

        <SealedBadge />
      </div>
    </footer>
  );
}
