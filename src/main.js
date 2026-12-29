import './styles.css';

const states = {
  loading: document.querySelector('.state-loading'),
  empty: document.querySelector('.state-empty'),
  error: document.querySelector('.state-error'),
  data: document.querySelector('.state-data'),
};

/** @param {'loading'|'empty'|'error'|'data'} state */
function showState(state) {
  for (const [name, panel] of Object.entries(states)) {
    const visible = name === state;
    panel.classList.toggle('is-visible', visible);
    panel.setAttribute('aria-hidden', String(!visible));
  }
}

// This static widget has no remote content to load; show its title immediately.
showState('data');

// Observe platform and OS theme changes. Theme colors are CSS-variable driven,
// so the heading updates without a redraw or a hard-coded color assignment.
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
const onOsThemeChange = () => document.documentElement.dataset.osTheme = colorScheme.matches ? 'dark' : 'light';
colorScheme.addEventListener?.('change', onOsThemeChange);
onOsThemeChange();

const themeObserver = new MutationObserver(() => {
  document.documentElement.dataset.platformTheme = document.documentElement.getAttribute('data-theme') || 'system';
});
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// This title-only widget has no instrument or date entity to publish or consume.
// Keep the standard FDC3 boundary guarded for preview and standalone contexts.
if (typeof window.fdc3 !== 'undefined') {
  try {
    // No context listener is applicable to this static, entity-free widget.
  } catch {
    // The widget remains usable if interop is unavailable.
  }
}
