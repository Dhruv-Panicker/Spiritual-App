/**
 * Expo app config: loads .env and injects environment variables into extra.
 * - Local: create .env from .env.example and fill in values.
 * - EAS Build: set secrets with `eas secret:create`; they are available as process.env.
 * See ENV_SETUP.md for details.
 */
const path = require('path');

// Load .env from project root (for local dev and any env file)
require('dotenv').config({ path: path.resolve(__dirname, '.env'), quiet: true });

// Env keys we inject into extra (from .env or EAS secrets)
// Note: GOOGLE_SHEETS_API_KEY / GOOGLE_SHEET_ID / ADMIN_EMAILS are no longer
// bundled into the app — they are only read from .env by the local
// migration scripts in scripts/.
const ENV_KEYS = [
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'GOOGLE_APPS_SCRIPT_WEBHOOK_URL',
  'PRAYER_RECIPIENT_EMAIL',
  'APP_NAME',
  'APP_STORE_LINK',
  'PLAY_STORE_LINK',
  'WEB_APP_LINK',
];

const extraFromEnv = {};
ENV_KEYS.forEach((key) => {
  const value = process.env[key];
  if (value !== undefined && value !== '') {
    extraFromEnv[key] = value;
  }
});

// Expo passes in the config from app.json; merge the env values into its
// extra (e.g. eas.projectId stays, env values override).
module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...(config.extra || {}),
    ...extraFromEnv,
  },
});
