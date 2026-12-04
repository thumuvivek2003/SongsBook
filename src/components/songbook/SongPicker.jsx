import { cx } from '../../utils/cx';

/** Checklist of songs plus one-tap presets. `selectedIds` is a Set. */
export default function SongPicker({ songs, selectedIds, onChange, presets }) {
  const toggle = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onChange([...next]);
  };

  return (
    <div className="song-picker">
      <div className="chips song-picker__presets" role="group" aria-label="Quick selection">
        {presets.map(({ label, ids }) => (
          <button key={label} type="button" className="pill pill--ghost" onClick={() => onChange(ids)}>
            {label}
          </button>
        ))}
      </div>

      <ul className="song-picker__list">
        {songs.map((song) => (
          <li key={song.id}>
            <label className={cx('song-picker__item', selectedIds.has(song.id) && 'is-selected')}>
              <input type="checkbox" checked={selectedIds.has(song.id)} onChange={() => toggle(song.id)} />
              <span className="song-picker__num">{song.number}</span>
              <span className="song-picker__title">
                <span lang="te">{song.titleTelugu}</span>
                <small>{song.title}</small>
              </span>
              {!song.hasLyrics && <span className="song-picker__tag">no lyrics yet</span>}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
