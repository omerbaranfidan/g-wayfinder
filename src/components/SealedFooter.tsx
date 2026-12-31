import { UI_COPY } from '../data/i18n';
import { GITHUB_PROFILE_URL, GITHUB_REPO_URL, LAST_VERIFIED_DATE } from '../data/meta';
import type { Lang } from '../types/catalog';

function PixelSealMark() {
  return (
    <svg viewBox="0 0 57 36" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="currentColor">
        <rect x="31" y="2" width="6" height="1" />
        <rect x="30" y="3" width="8" height="1" />
        <rect x="29" y="4" width="11" height="1" />
        <rect x="28" y="5" width="3" height="1" />
        <rect x="32" y="5" width="9" height="1" />
        <rect x="26" y="6" width="16" height="1" />
        <rect x="26" y="7" width="17" height="1" />
        <rect x="27" y="8" width="17" height="1" />
        <rect x="32" y="9" width="12" height="1" />
        <rect x="34" y="10" width="11" height="1" />
        <rect x="35" y="11" width="11" height="1" />
        <rect x="34" y="12" width="1" height="1" />
        <rect x="36" y="12" width="10" height="1" />
        <rect x="33" y="13" width="2" height="1" />
        <rect x="36" y="13" width="11" height="1" />
        <rect x="32" y="14" width="4" height="1" />
        <rect x="37" y="14" width="10" height="1" />
        <rect x="32" y="15" width="4" height="1" />
        <rect x="37" y="15" width="11" height="1" />
        <rect x="31" y="16" width="5" height="1" />
        <rect x="37" y="16" width="11" height="1" />
        <rect x="30" y="17" width="7" height="1" />
        <rect x="38" y="17" width="10" height="1" />
        <rect x="2" y="18" width="1" height="1" />
        <rect x="29" y="18" width="8" height="1" />
        <rect x="38" y="18" width="10" height="1" />
        <rect x="2" y="19" width="3" height="1" />
        <rect x="9" y="19" width="1" height="1" />
        <rect x="28" y="19" width="9" height="1" />
        <rect x="38" y="19" width="11" height="1" />
        <rect x="3" y="20" width="3" height="1" />
        <rect x="8" y="20" width="2" height="1" />
        <rect x="27" y="20" width="10" height="1" />
        <rect x="38" y="20" width="11" height="1" />
        <rect x="3" y="21" width="7" height="1" />
        <rect x="25" y="21" width="12" height="1" />
        <rect x="38" y="21" width="11" height="1" />
        <rect x="4" y="22" width="7" height="1" />
        <rect x="24" y="22" width="13" height="1" />
        <rect x="38" y="22" width="8" height="1" />
        <rect x="47" y="22" width="2" height="1" />
        <rect x="5" y="23" width="6" height="1" />
        <rect x="22" y="23" width="15" height="1" />
        <rect x="38" y="23" width="8" height="1" />
        <rect x="47" y="23" width="2" height="1" />
        <rect x="6" y="24" width="3" height="1" />
        <rect x="11" y="24" width="2" height="1" />
        <rect x="19" y="24" width="17" height="1" />
        <rect x="37" y="24" width="9" height="1" />
        <rect x="47" y="24" width="2" height="1" />
        <rect x="8" y="25" width="28" height="1" />
        <rect x="37" y="25" width="8" height="1" />
        <rect x="46" y="25" width="3" height="1" />
        <rect x="9" y="26" width="27" height="1" />
        <rect x="37" y="26" width="8" height="1" />
        <rect x="46" y="26" width="3" height="1" />
        <rect x="10" y="27" width="25" height="1" />
        <rect x="36" y="27" width="8" height="1" />
        <rect x="45" y="27" width="4" height="1" />
        <rect x="11" y="28" width="17" height="1" />
        <rect x="29" y="28" width="6" height="1" />
        <rect x="36" y="28" width="7" height="1" />
        <rect x="45" y="28" width="4" height="1" />
        <rect x="13" y="29" width="14" height="1" />
        <rect x="28" y="29" width="6" height="1" />
        <rect x="36" y="29" width="6" height="1" />
        <rect x="44" y="29" width="6" height="1" />
        <rect x="15" y="30" width="11" height="1" />
        <rect x="27" y="30" width="7" height="1" />
        <rect x="35" y="30" width="6" height="1" />
        <rect x="44" y="30" width="7" height="1" />
        <rect x="18" y="31" width="6" height="1" />
        <rect x="26" y="31" width="7" height="1" />
        <rect x="34" y="31" width="4" height="1" />
        <rect x="45" y="31" width="8" height="1" />
        <rect x="25" y="32" width="7" height="1" />
        <rect x="46" y="32" width="9" height="1" />
        <rect x="24" y="33" width="6" height="1" />
        <rect x="48" y="33" width="6" height="1" />
        <rect className="sbb-eye-lid" x="31" y="5" width="1" height="1" />
      </g>
    </svg>
  );
}

export function SealedBadge({ floating = false }: { floating?: boolean }) {
  return (
    <a
      className={`sbb-badge ${floating ? 'sbb-floating' : ''}`}
      href={GITHUB_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="sealed by baran"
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
