const CB = window.CB || {};
CB.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    CB.router.init();
  },
  applyTheme() {
    let t = CB.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = CB.storage.getSettings(); s.theme = theme; CB.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    CB.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for ContactBook' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    CB.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    CB.utils.toast('Sample data loaded', 'success');
    CB.router.navigate('dashboard');
  }
};
window.CB = CB;
