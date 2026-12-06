// Static pages (about, privacy, imprint): just the shared chrome.
import { mountShell } from './shell';
mountShell(document.body.dataset.nav ?? '');
