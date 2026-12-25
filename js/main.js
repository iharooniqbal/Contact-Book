document.addEventListener('DOMContentLoaded', () => {
  CB.router.register('dashboard', el => CB.modules.dashboard.render(el));
  CB.router.register('items', el => CB.modules.items.render(el));
  CB.router.register('logs', el => CB.modules.logs.render(el));
  CB.router.register('settings', el => CB.modules.settings.render(el));
  CB.app.init();
});
