import { createRoot } from 'react-dom/client';
import { App } from './App';
import { addTask, completeTask, flush, getState, initStore } from './store';
import { startCloud } from './lib/cloud';
import { link, type Command, type Who } from './lib/link';
import { parseQuickAdd } from './lib/parse';
import './styles.css';

async function start() {
  const who = await link.who();
  await initStore(who.id);
  const command = (c: Command) => {
    if (c.t === 'done' && c.id) completeTask(c.id);
    if (c.t === 'add' && c.text) {
      const s = getState().settings, p = parseQuickAdd(c.text, s, s.smartDates);
      if (p.content) addTask({ content: p.content, due: p.due, labels: p.labels, priority: (p.priority ?? 4) as 1 | 2 | 3 | 4 });
    }
  };
  createRoot(document.getElementById('root')!).render(<App />);
  if (who.id !== 'guest') startCloud(who);
  const close = link.open({
    // Another account: start again with that account's own list, nothing is shared.
    who: (w: Who) => { if (w.id !== who.id) { flush(); location.reload(); } },
    command,
    theme: () => window.dispatchEvent(new Event('speakopat-theme')),
  });
  window.addEventListener('pagehide', () => { flush(); close(); });
}
void start();
