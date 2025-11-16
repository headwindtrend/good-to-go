(function() {
  if (!document.getElementById('status-badge-style')) {
    const style = document.createElement('style');
    style.id = 'status-badge-style';
    style.textContent = `
      [data-status]::after {
        content: var(--status-text, "");
        position: fixed;
        top: 50%; left: 50%;
        transform: translate(-50%, -50%) scale(var(--scale, 1));
        background: var(--status-bg, #4caf50);
        color: #fff;
        font: bold 1rem system-ui;
        padding: 12px 20px;
        border-radius: 12px;
        z-index: 9999;
        pointer-events: none;
        opacity: var(--opacity, 0);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        animation: var(--status-anim, none);
      }
      @keyframes shrinkIn {
        0% {--scale: 10; --opacity: 0}
        20% {--scale: 8; --opacity: .2}
        40% {--scale: 6; --opacity: .4}
        60% {--scale: 4; --opacity: .6}
        80% {--scale: 2; --opacity: .8}
        100% {--scale: 1; --opacity: 1}
      }`;
    document.head.appendChild(style);
  }
  const handler = () => {
    if (document.visibilityState === "visible") {
      const root = document.documentElement;
      root.dataset.status = '';
      root.style.setProperty('--status-text', '"Good to go"');
      root.style.setProperty('--status-bg', '#4caf50');
      root.style.setProperty('--status-anim', 'shrinkIn 1.2s ease-out forwards');
      setTimeout(() => {
        delete root.dataset.status;
        root.style.removeProperty('--status-text');
        root.style.removeProperty('--status-bg');
        root.style.removeProperty('--status-anim');
      }, 2000);
    }
  };
  document.addEventListener('visibilitychange', handler);
  if (document.visibilityState === 'visible') handler();
})();
