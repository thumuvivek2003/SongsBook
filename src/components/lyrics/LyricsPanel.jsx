import { Fragment } from 'react';
import { LuExternalLink, LuMusic, LuTriangleAlert, LuUsers } from 'react-icons/lu';
import { fontStack, getFont } from '../../config/fonts';
import { TEXT_SCALES } from '../../config/textScale';
import { cx } from '../../utils/cx';
import { labelSections } from '../../utils/lyrics';
import EmptyState from '../ui/EmptyState';
import StarDivider from '../ui/StarDivider';

/** Matches a "back to the refrain" marker such as ||తార||. */
const REFRAIN_CUE = /(\|\|[^|]+\|\|)/;

/**
 * Lyrics card. `light` is cream paper with dark ink (best in daylight and for
 * elders); `dark` is night-blue with warm text (easier on the eyes when
 * carolling after dark).
 */
export default function LyricsPanel({ song, scaleIndex, fontId, theme = 'light' }) {
  const font = getFont(fontId);

  if (!song.hasLyrics) {
    return (
      <div className={cx('lyrics', 'lyrics--empty', `lyrics--${theme}`)}>
        <EmptyState icon={LuMusic} title="Lyrics coming soon">
          The words for this song haven’t been added yet.
        </EmptyState>
      </div>
    );
  }

  return (
    <article className={cx('lyrics', `lyrics--${theme}`)} lang="te" style={{ '--text-scale': TEXT_SCALES[scaleIndex] * font.scale, '--lyrics-font': fontStack(font) }}>
      {labelSections(song.lyrics).map((section, index) => (
        <Fragment key={`${section.type}-${index}`}>
          {index > 0 && <StarDivider />}
          <section className={cx('lyrics__section', `lyrics__section--${section.type}`)}>
            <h2 className="lyrics__label">{section.label}</h2>
            <p className="lyrics__lines">
              {section.lines.map((line, lineIndex) => (
                <span key={lineIndex} className="lyrics__line">
                  {line.split(REFRAIN_CUE).map((part, partIndex) =>
                    partIndex % 2 ? (
                      <span key={partIndex} className="lyrics__cue">
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </span>
              ))}
            </p>
          </section>
        </Fragment>
      ))}

      {song.lyricsArePlaceholder && (
        <p className="lyrics__note" lang="en">
          <LuTriangleAlert aria-hidden="true" />
          Sample words only — the real lyrics for this song still need to be added.
        </p>
      )}
      {song.lyricsCredit && (
        <p className="lyrics__note" lang="en">
          <LuUsers aria-hidden="true" />
          {song.lyricsCredit}
        </p>
      )}
      {song.lyricsSource && (
        <a className="lyrics__note lyrics__source" lang="en" href={song.lyricsSource} target="_blank" rel="noreferrer">
          <LuExternalLink aria-hidden="true" />
          Lyrics source
        </a>
      )}
    </article>
  );
}
