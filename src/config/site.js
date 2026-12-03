/** App-wide copy and contact details. Song suggestions are sent to `contact`. */
export const SITE = Object.freeze({
  name: 'Christmas Songbook',
  tagline: 'Telugu Christmas Songs',
  /** Footer dedication, one entry per line. */
  dedication: Object.freeze(['Praise the Lord, the Saviour', 'Our Lord, Our God, Jesus Christ']),
  copyrightYear: 2026,
  contact: Object.freeze({
    /** International format without "+" or spaces, e.g. "919876543210". Empty = sender picks the chat. */
    whatsappNumber: '917032988615',
    email: 'vivek10t0@gmail.com',
  }),
});
