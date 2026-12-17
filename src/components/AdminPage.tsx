import React, { useEffect, useState } from 'react';
import { PREFIXES, PrefixCode, formatDisplayName, buildInviteLink, buildInviteMessage, GROOM_NAME, BRIDE_NAME } from '../guest';

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState<PrefixCode>(PREFIXES[0].code);
  const [name, setName] = useState('');
  // Cleared whenever the form changes, so a link for the previous guest can't be copied by mistake
  const [generated, setGenerated] = useState<{ link: string; displayName: string } | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setGenerated({
      link: buildInviteLink(window.location.origin, prefix, name),
      displayName: formatDisplayName(prefix, name),
    });
  };

  const message = generated ? buildInviteMessage(generated.displayName, generated.link) : '';

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`✓ ${label}`);
    } catch {
      setToast('Copy failed. Please copy manually.');
    }
  };

  const field = 'w-full bg-white border border-stone-300 text-stone-800 rounded-lg p-3 focus:outline-none focus:border-[#A68846] focus:ring-2 focus:ring-[#A68846]/20';
  const label = 'block text-stone-500 text-xs uppercase tracking-widest mb-2 font-bold';

  return (
    <div className="min-h-screen bg-[#FBF7F0] flex items-start sm:items-center justify-center p-4 sm:p-6 font-sans">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] w-full max-w-lg border border-[#A68846]/25">
        <h1 className="text-3xl font-serif text-[#91763A] text-center">Invitation Link Generator</h1>
        <p className="text-center text-stone-400 text-sm mt-1 mb-8">{GROOM_NAME} &amp; {BRIDE_NAME}</p>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label htmlFor="prefix" className={label}>Select Prefix</label>
            <select id="prefix" value={prefix} onChange={e => { setPrefix(e.target.value as PrefixCode); setGenerated(null); }} className={`${field} cursor-pointer`}>
              {PREFIXES.map(p => <option key={p.code} value={p.code}>{p.label}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="guest" className={label}>Guest Name</label>
            <input id="guest" type="text" value={name} onChange={e => { setName(e.target.value); setGenerated(null); }} placeholder="e.g. Sanjaya" className={field} />
            {name.trim() && (
              <p className="text-xs text-stone-400 mt-2">Shows as: <span className="text-[#91763A] font-semibold">{formatDisplayName(prefix, name)}</span></p>
            )}
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-3 bg-[#A68846] text-white font-bold uppercase tracking-[0.2em] text-sm rounded-lg hover:bg-[#91763A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Generate Link
          </button>
        </form>

        <div className="mt-8 space-y-4">
          <div>
            <p className={label}>Generated Link</p>
            <div className="p-3 rounded-lg bg-stone-50 border border-stone-200 text-sm break-all min-h-[46px]">
              {generated ? (
                <a href={generated.link} target="_blank" rel="noreferrer" className="text-[#7A5A1E] underline underline-offset-2">{generated.link}</a>
              ) : (
                <span className="text-stone-400">Generate a link to see it here.</span>
              )}
            </div>
          </div>

          {generated && (
            <div>
              <p className={label}>Message Preview</p>
              <div className="p-3 rounded-lg bg-stone-50 border border-stone-200 text-sm text-stone-700 whitespace-pre-wrap break-words leading-relaxed max-h-72 overflow-y-auto">
                {message}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && copy(generated.link, 'Link copied!')}
              className="flex-1 py-2.5 border border-[#A68846] text-[#7A5A1E] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#A68846]/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Copy Link Only
            </button>
            <button
              type="button"
              disabled={!generated}
              onClick={() => copy(message, 'Message copied!')}
              className="flex-1 py-2.5 bg-[#111111] text-white font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-black/80 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Copy Full Message
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-sm shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
};
