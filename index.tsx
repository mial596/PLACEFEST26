import React from 'react';
import { createRoot } from 'react-dom/client';
import { Auth0Provider } from '@auth0/auth0-react';
import { App } from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = createRoot(rootElement);

// Auth0 Configuration
const domain = "dev-hufuzxypolqfrv2m.us.auth0.com";
const clientId = "sG03LQ2oQ1lMs1K5ycGFVjWsuMuovsLp";
const redirectUri = window.location.origin;

root.render(
  <React.StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: redirectUri,
      }}
    >
      <App />
    </Auth0Provider>
  </React.StrictMode>
);