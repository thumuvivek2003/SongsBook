import { useMemo } from 'react';
import { LuFileDown, LuListChecks } from 'react-icons/lu';
import SheetPreview from '../components/songbook/SheetPreview';
import SongPicker from '../components/songbook/SongPicker';
import SongSheet from '../components/songbook/SongSheet';
import EmptyState from '../components/ui/EmptyState';
import FontPicker from '../components/ui/FontPicker';
import SegmentedControl from '../components/ui/SegmentedControl';
import Stepper from '../components/ui/Stepper';
import { fontStack, getFont } from '../config/fonts';
import { SITE } from '../config/site';
import { COLUMN_OPTIONS, DEFAULT_SETTINGS, DENSITIES, FONT_SIZE, PAGE_MARGIN, PAGE_SIZES } from '../config/songbook';
import { usePreferences } from '../context/PreferencesContext';
import { songs } from '../data/songs';
import { useLocalStorage } from '../hooks/useLocalStorage';

const PAGE_SIZE_OPTIONS = Object.entries(PAGE_SIZES).map(([value, { label }]) => ({ value, label }));
const allIds = songs.map((song) => song.id);
const withLyricsIds = songs.filter((song) => song.hasLyrics).map((song) => song.id);

/**
 * Builds a compact, white-background songbook from the chosen songs and hands
 * it to the browser's print engine, which saves it as a real-text PDF. That
 * engine shapes Telugu correctly — something client-side PDF libraries don't.
 */
export default function SongbookPage() {
  const { favorites, lyricsFont, setLyricsFont } = usePreferences();
  const [storedSettings, setStoredSettings] = useLocalStorage('songbook:pdf-settings', DEFAULT_SETTINGS);
  const [storedIds, setStoredIds] = useLocalStorage('songbook:pdf-songs', allIds);

  const settings = useMemo(() => {
    const merged = { ...DEFAULT_SETTINGS, ...storedSettings };
    return PAGE_SIZES[merged.pageSize] ? merged : { ...merged, pageSize: DEFAULT_SETTINGS.pageSize };
  }, [storedSettings]);
  const updateSetting = (key) => (value) => setStoredSettings({ ...settings, [key]: value });

  const selectedIds = useMemo(() => new Set(Array.isArray(storedIds) ? storedIds : allIds), [storedIds]);
  const sheetSongs = songs.filter((song) => selectedIds.has(song.id) && (song.hasLyrics || settings.includeWithoutLyrics));

  const font = getFont(lyricsFont);
  const pageRule = `@page { size: ${settings.pageSize} portrait; margin: ${PAGE_MARGIN}mm; }`;

  const handleDownload = async () => {
    await document.fonts.ready; // never print with a fallback font
    window.print();
  };

  const presets = [
    { label: `All (${allIds.length})`, ids: allIds },
    { label: `With lyrics (${withLyricsIds.length})`, ids: withLyricsIds },
    { label: `Favorites (${favorites.length})`, ids: favorites },
    { label: 'Clear', ids: [] },
  ];

  const downloadButton = (
    <button type="button" className="btn btn--gold" onClick={handleDownload} disabled={sheetSongs.length === 0}>
      <LuFileDown aria-hidden="true" />
      <span>Download PDF</span>
    </button>
  );

  return (
    <div className="page songbook">
      <style>{pageRule}</style>

      <header className="page__header no-print">
        <div>
          <h1 className="page__title">PDF Songbook</h1>
          <p className="page__subtitle">A compact, white-page sheet of your songs to print or carry on your phone.</p>
        </div>
      </header>

      <div className="songbook__layout">
        <div className="songbook__settings no-print">
          <section className="panel songbook__card">
            <h2 className="songbook__card-title">
              <span className="songbook__step">1</span> Choose songs
            </h2>
            <SongPicker songs={songs} selectedIds={selectedIds} onChange={setStoredIds} presets={presets} />
            <label className="check">
              <input type="checkbox" checked={settings.includeWithoutLyrics} onChange={(event) => updateSetting('includeWithoutLyrics')(event.target.checked)} />
              <span>List songs that have no lyrics yet (title only)</span>
            </label>
          </section>

          <section className="panel songbook__card">
            <h2 className="songbook__card-title">
              <span className="songbook__step">2</span> Layout
            </h2>
            <div className="setting">
              <span className="setting__label">Telugu font</span>
              <FontPicker id="songbook-font" value={lyricsFont} onChange={setLyricsFont} />
            </div>
            <div className="setting">
              <span className="setting__label">Text size</span>
              <Stepper label="text size" value={settings.fontSize} onChange={updateSetting('fontSize')} format={(value) => `${value} pt`} {...FONT_SIZE} />
            </div>
            <div className="setting">
              <span className="setting__label">Columns</span>
              <SegmentedControl label="Columns" options={COLUMN_OPTIONS} value={settings.columns} onChange={updateSetting('columns')} />
            </div>
            <div className="setting">
              <span className="setting__label">Spacing</span>
              <SegmentedControl label="Spacing" options={DENSITIES} value={settings.density} onChange={updateSetting('density')} />
            </div>
            <div className="setting">
              <span className="setting__label">Paper</span>
              <SegmentedControl label="Paper size" options={PAGE_SIZE_OPTIONS} value={settings.pageSize} onChange={updateSetting('pageSize')} />
            </div>
            <label className="check">
              <input type="checkbox" checked={settings.showHeading} onChange={(event) => updateSetting('showHeading')(event.target.checked)} />
              <span>Show the “{SITE.name}” heading</span>
            </label>
          </section>
        </div>

        <section className="songbook__output" aria-label="Preview">
          {sheetSongs.length === 0 ? (
            <div className="panel no-print">
              <EmptyState icon={LuListChecks} title="No songs selected">
                Tick at least one song to build your songbook.
              </EmptyState>
            </div>
          ) : (
            <SheetPreview
              pageSize={settings.pageSize}
              renderSummary={(pageCount) => (
                <div className="songbook__bar panel no-print">
                  <p className="songbook__summary">
                    <strong>
                      {sheetSongs.length} {sheetSongs.length === 1 ? 'song' : 'songs'}
                    </strong>{' '}
                    · about {pageCount} {pageCount === 1 ? 'page' : 'pages'} · {settings.pageSize}
                    <span className="songbook__hint">In the next screen choose “Save as PDF”.</span>
                  </p>
                  {downloadButton}
                </div>
              )}
            >
              <SongSheet songs={sheetSongs} settings={settings} fontFamily={fontStack(font)} fontSizePt={settings.fontSize * font.scale} />
            </SheetPreview>
          )}
        </section>
      </div>
    </div>
  );
}
