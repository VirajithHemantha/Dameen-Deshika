type SheetName = 'rsvp';

type SheetPayload = Record<string, string | number>;

// Web app URL from Apps Script (Deploy > Manage deployments).
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzrH1pTVJUHp1iCipcOgT2aqHhBRTLt5ubbeIyLo52dkSUwDOQ0GYRpFtPy7h7AWz0Z1w/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL');
  }

  // A form-encoded body needs no CORS preflight, so the script's reply can be read.
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, payload: JSON.stringify(payload) }),
  });

  const result = await response.json();
  if (!result.ok) {
    throw new Error(result.error || 'RSVP was not saved');
  }
}
