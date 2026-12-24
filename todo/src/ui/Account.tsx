import { useState } from 'react';
import { adoptGuest, syncNow, useCloud, type CloudState } from '../lib/cloud';
import { link } from '../lib/link';
import { toast } from '../store';
import { Icon } from './icons';

const STATUS: Record<CloudState['status'], string> = {
  off: 'Saved on this device', syncing: 'Saving…', synced: 'Saved in your account', offline: 'Offline. It will be saved when you reconnect', error: 'Not saved in your account yet',
};

export function SyncBadge() {
  const c = useCloud();
  if (!c.user) return null;
  return <span className={`sync-dot ${c.status}`} title={STATUS[c.status]} role="img" aria-label={STATUS[c.status]} />;
}

export function AccountPanel() {
  const c = useCloud();
  const [busy, setBusy] = useState(false);
  if (!c.user) {
    return (
      <div className="account">
        <h3>Sign in to keep your list with you</h3>
        <p className="muted">Without an account the list stays in this browser only. Sign in with your Speakopat account and it follows you to your phone, tablet and computer. Only you can see it, not your class or your teacher.</p>
        <div className="row"><button type="button" className="btn primary" onClick={() => link.go('login')}>Student sign in</button><button type="button" className="btn" onClick={() => link.go('account')}>Sign in with email</button></div>
      </div>
    );
  }
  const u = c.user;
  return (
    <div className="account">
      <div className="account-card">
        <span className="avatar letter">{(u.name || u.mail || '?')[0].toUpperCase()}</span>
        <div className="grow"><b>{u.name || u.mail}</b><div className="muted small">Your Speakopat account. Only you can see this list and its reminders.</div></div>
      </div>
      <div className="set-row">
        <div className="grow">
          <div><span className={`sync-dot ${c.status}`} /> {STATUS[c.status]}</div>
          <div className="muted small">{c.error ?? (c.lastSync ? `Last saved ${new Date(c.lastSync).toLocaleTimeString()}` : 'Your list is on every device where you sign in.')}</div>
        </div>
        <button type="button" className="btn" onClick={syncNow}><Icon name="repeat" size={16} /> Save now</button>
      </div>
      {c.guest > 0 && (
        <div className="set-row">
          <div className="grow"><div>{c.guest} open task{c.guest === 1 ? '' : 's'} on this device without an account</div><div className="muted small">Move them only if you wrote them.</div></div>
          <button type="button" className="btn" disabled={busy} onClick={async () => { setBusy(true); await adoptGuest(); setBusy(false); toast('Moved to your account'); }}>Move to my account</button>
        </div>
      )}
      <p className="muted small">Saved in your account: tasks, projects, sections, labels, filters, comments, settings, goals and Paw Points. Attached files, voice notes and your own sounds stay on the device where you added them.</p>
    </div>
  );
}
