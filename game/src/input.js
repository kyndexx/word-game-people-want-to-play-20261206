/** Pointer and keyboard. The board is redrawn by the dispatcher. */

export function bindInput(root, dispatch) {
  root.addEventListener('pointerover', (event) => {
    const tile = event.target.closest('[data-index]');
    if (!tile || tile.dataset.act === 'end') return;
    dispatch({ type: 'aim', index: Number(tile.dataset.index) });
  });

  root.addEventListener('click', (event) => {
    const node = event.target.closest('[data-act]');
    if (!node) return;
    const index = node.dataset.index === undefined ? undefined : Number(node.dataset.index);
    dispatch({ type: node.dataset.act, index });
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'Enter' || key === ' ') {
      event.preventDefault();
    }
    if (event.repeat && key !== 'ArrowLeft' && key !== 'ArrowRight') return;
    if (key === 'ArrowLeft') dispatch({ type: 'nudge', delta: -1 });
    else if (key === 'ArrowRight') dispatch({ type: 'nudge', delta: 1 });
    else if (key === 'Enter' || key === ' ') dispatch({ type: 'confirm' });
    else if (key === 'h' || key === 'H' || key === '?') dispatch({ type: 'help' });
    else if (key === 'm' || key === 'M') dispatch({ type: 'mute' });
    else if (key === 'Escape') dispatch({ type: 'close-help' });
  });
}
