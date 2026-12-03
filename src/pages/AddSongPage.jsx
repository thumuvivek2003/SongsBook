import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { LuMail } from 'react-icons/lu';
import { SITE } from '../config/site';
import { extractYouTubeId } from '../utils/youtube';

const LANGUAGES = ['Telugu', 'English', 'Hindi', 'Tamil', 'Other'];
const EMPTY_FORM = { title: '', youtubeUrl: '', language: LANGUAGES[0], name: '', note: '' };

function validate(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Please enter the song name.';
  if (form.youtubeUrl.trim() && !extractYouTubeId(form.youtubeUrl)) {
    errors.youtubeUrl = 'That doesn’t look like a YouTube link. Paste the link from the Share button.';
  }
  return errors;
}

function buildMessage(form) {
  return [
    `🎄 Song suggestion for ${SITE.name}`,
    `Song: ${form.title.trim()}`,
    form.youtubeUrl.trim() && `YouTube: ${form.youtubeUrl.trim()}`,
    `Language: ${form.language}`,
    form.name.trim() && `From: ${form.name.trim()}`,
    form.note.trim() && `Note: ${form.note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * There is no backend yet, so a suggestion is handed to WhatsApp or the mail
 * app as a ready-to-send message. Set the recipient in config/site.js.
 */
export default function AddSongPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sentVia, setSentVia] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSentVia(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const channel = event.nativeEvent.submitter?.value ?? 'whatsapp';
    const message = encodeURIComponent(buildMessage(form));
    if (channel === 'email') {
      const subject = encodeURIComponent(`Song suggestion: ${form.title.trim()}`);
      window.location.href = `mailto:${SITE.contact.email}?subject=${subject}&body=${message}`;
    } else {
      window.open(`https://wa.me/${SITE.contact.whatsappNumber}?text=${message}`, '_blank', 'noopener');
    }
    setSentVia(channel);
  };

  return (
    <div className="page page--narrow">
      <header className="page__header">
        <div>
          <h1 className="page__title">Suggest a Song</h1>
          <p className="page__subtitle">Know a carol we should add? Send it over and we’ll include it.</p>
        </div>
      </header>

      <form className="panel form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="song-title">Song name *</label>
          <input
            id="song-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Bethlehemulo Sandhadi"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'song-title-error' : undefined}
            required
          />
          {errors.title && (
            <p className="field__error" id="song-title-error">
              {errors.title}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="song-youtube">YouTube link</label>
          <input
            id="song-youtube"
            name="youtubeUrl"
            type="url"
            inputMode="url"
            value={form.youtubeUrl}
            onChange={handleChange}
            placeholder="https://youtu.be/…"
            aria-invalid={Boolean(errors.youtubeUrl)}
            aria-describedby={errors.youtubeUrl ? 'song-youtube-error' : undefined}
          />
          {errors.youtubeUrl && (
            <p className="field__error" id="song-youtube-error">
              {errors.youtubeUrl}
            </p>
          )}
        </div>

        <div className="form__row">
          <div className="field">
            <label htmlFor="song-language">Language</label>
            <select id="song-language" name="language" value={form.language} onChange={handleChange}>
              {LANGUAGES.map((language) => (
                <option key={language}>{language}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="song-sender">Your name</label>
            <input id="song-sender" name="name" value={form.name} onChange={handleChange} autoComplete="name" />
          </div>
        </div>

        <div className="field">
          <label htmlFor="song-note">Anything else?</label>
          <textarea id="song-note" name="note" rows="3" value={form.note} onChange={handleChange} placeholder="Lyrics, the version you like, who sings it…" />
        </div>

        <div className="form__actions">
          <button type="submit" name="channel" value="whatsapp" className="btn btn--green">
            <FaWhatsapp aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </button>
          <button type="submit" name="channel" value="email" className="btn btn--ghost">
            <LuMail aria-hidden="true" />
            <span>Send by Email</span>
          </button>
        </div>

        <p className="form__status" role="status">
          {sentVia && `Your ${sentVia === 'email' ? 'email app' : 'WhatsApp'} should open with the message ready — just press send. Thank you!`}
        </p>
      </form>
    </div>
  );
}
