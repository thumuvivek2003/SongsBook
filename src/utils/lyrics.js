const NAMED_SECTIONS = { pallavi: 'పల్లవి', 'anu-pallavi': 'అను పల్లవి', chorus: 'కోరస్' };

/**
 * Section types used in songs.json: "pallavi", "anu-pallavi", "chorus" and "charanam".
 * Named sections keep their name; verses (charanam) are numbered 1, 2, 3…
 */
export function labelSections(lyrics) {
  let verseNumber = 0;
  return lyrics.map((section) => {
    const name = NAMED_SECTIONS[section.type];
    if (name) return { ...section, label: name, isNamed: true };
    verseNumber += 1;
    return { ...section, label: `${verseNumber}.`, isNamed: false };
  });
}
