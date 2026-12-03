import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import '@fontsource-variable/inter';
import '@fontsource-variable/noto-sans-telugu';
import '@fontsource-variable/playfair-display/wght-italic.css';
// Telugu lyric fonts (see config/fonts.js). Only the ones actually used get downloaded.
import '@fontsource/mallanna';
import '@fontsource/suranna';
import '@fontsource/mandali';
import '@fontsource/ramabhadra';
import '@fontsource/ntr';
import '@fontsource/gurajada';
import '@fontsource-variable/noto-serif-telugu';
import '@fontsource-variable/anek-telugu';
import './styles/index.css';

import App from './App';
import { PlayerProvider } from './context/PlayerContext';
import { PreferencesProvider } from './context/PreferencesContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <PreferencesProvider>
        <PlayerProvider>
          <App />
        </PlayerProvider>
      </PreferencesProvider>
    </BrowserRouter>
  </StrictMode>,
);
