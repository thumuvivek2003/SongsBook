import { SITE } from '../../config/site';
import { cx } from '../../utils/cx';
import { labelSections } from '../../utils/lyrics';

/**
 * The printable songbook: black text on white, no decoration, real text (so it
 * stays selectable and searchable in the PDF). The same markup is used for the
 * on-screen preview and for the printed page.
 */
export default function SongSheet({ songs, settings, fontFamily, fontSizePt }) {
  return (
    <article
      className={cx('sheet', `sheet--${settings.density}`)}
      lang="te"
      style={{ '--sheet-font': fontFamily, '--sheet-size': `${fontSizePt}pt`, '--sheet-columns': settings.columns }}
    >
      {settings.showHeading && (
        <header className="sheet__heading">
          <h1>{SITE.name}</h1>
          <p>{SITE.tagline}</p>
        </header>
      )}

      <div className="sheet__songs">
        {songs.map((song) => (
          <section key={song.id} className="sheet-song">
            <h2 className="sheet-song__title">
              <span className="sheet-song__num">{song.id}</span>
              <span>
                {song.titleTelugu}
                <small className="sheet-song__en" lang="en">{song.title}</small>
              </span>
            </h2>
            {labelSections(song.lyrics).map((section, index) => (
              <p key={`${section.type}-${index}`} className={cx('sheet-song__stanza', section.isNamed && 'sheet-song__stanza--refrain')}>
                <span className="sheet-song__label">{section.isNamed ? `${section.label}: ` : `${section.label} `}</span>
                {section.lines.map((line, lineIndex) => (
                  <span key={lineIndex} className="sheet-song__line">
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
