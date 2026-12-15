// Event delegation unic pentru toate handlerele inline migrate din shell/core/mode.
// Atributele nu conțin cod: date-action (click), data-change (change), data-keydown (keydown)
// sunt doar chei de acțiune, iar handler-ele sunt înregistrate explicit de nucleu.
//
//   installActionDelegation({ 'open-org-modal': () => ..., 'shift-change': (el, e) => ... });
//
// Cheile pot fi comune tuturor evenimentelor sau calificate: `click:<actiune>`,
// `change:<actiune>`, `keydown:<actiune>`.
export function installActionDelegation(handlers, root = document) {
  const invoke = (event, attr) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const el = target.closest('[' + attr + ']');
    if (!el || !root.contains(el)) return;
    const action = el.getAttribute(attr);
    if (!action) return;
    const handler = handlers[event.type + ':' + action] || handlers[action];
    if (typeof handler === 'function') handler(el, event);
  };
  root.addEventListener('click', e => invoke(e, 'data-action'));
  root.addEventListener('change', e => invoke(e, 'data-change'));
  root.addEventListener('keydown', e => invoke(e, 'data-keydown'));
}
