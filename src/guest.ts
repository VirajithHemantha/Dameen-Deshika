import { useParams, useSearchParams } from 'react-router-dom';

export const GROOM_NAME = 'Dameen';
export const BRIDE_NAME = 'Deshika';

// label = shown in the admin dropdown, code = short value kept in the link
export const PREFIXES = [
  { label: 'Mr.', code: 'mr' },
  { label: 'Mrs.', code: 'mrs' },
  { label: 'Miss', code: 'miss' },
  { label: 'Mr. & Mrs.', code: 'mrmrs' },
  { label: 'Family', code: 'family' },
  { label: 'Dear', code: 'dear' },
] as const;

export type PrefixCode = (typeof PREFIXES)[number]['code'];

const fromAny = (value: string | null): PrefixCode | null => {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  const match = PREFIXES.find(p => p.code === v || p.label.toLowerCase() === v);
  return match ? match.code : null;
};

/** "Mr. Sanjaya", "Sanjaya and Family", "Sanjaya" (for Dear / no prefix). Never contains "Dear". */
export const formatDisplayName = (code: PrefixCode | null, name: string): string => {
  const n = name.trim().replace(/\s+/g, ' ');
  if (!n) return '';
  switch (code) {
    case 'family':
      return `${n} and Family`;
    case 'dear':
    case null:
      return n;
    default:
      return `${PREFIXES.find(p => p.code === code)!.label} ${n}`;
  }
};

/** {origin}/{guestName}?p={prefixCode} — the name is URL-encoded. */
export const buildInviteLink = (origin: string, code: PrefixCode, name: string): string => {
  const n = name.trim().replace(/\s+/g, ' ');
  return `${origin.replace(/\/$/, '')}/${encodeURIComponent(n)}?p=${code}`;
};

export const buildInviteMessage = (displayName: string, link: string): string =>
  `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

/** Guest display name from /{guestName}?p=... (also accepts the older ?prefix=&name= links). */
export const useGuestName = (): string | null => {
  const { guest } = useParams();
  const [params] = useSearchParams();
  const name = guest ?? params.get('name');
  if (!name || !name.trim()) return null;
  const code = fromAny(params.get('p') ?? params.get('prefix'));
  return formatDisplayName(code, name) || null;
};
