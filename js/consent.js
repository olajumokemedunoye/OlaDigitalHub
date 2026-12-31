// Google Analytics loads only after a visitor accepts it. Self-contained because
// the product pages don't use css/style.css.
(() => {
  const GA_ID = 'G-7EPNFPRV03';
  const KEY = 'odh-analytics-consent';
  const MAX_AGE = 182 * 24 * 60 * 60 * 1000; // ask again after about six months
  let banner = null;
  let opener = null;

  const readChoice = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      const age = Date.now() - saved.date;
      if (['accepted', 'rejected'].includes(saved.choice) && age >= 0 && age < MAX_AGE) return saved.choice;
    } catch { /* No usable saved choice: ask. */ }
    return null;
  };

  const saveChoice = choice => {
    try { localStorage.setItem(KEY, JSON.stringify({ choice, date: Date.now() })); } catch { /* Ask on the next page. */ }
  };

  const startAnalytics = () => {
    window[`ga-disable-${GA_ID}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    if (document.getElementById('ga-script')) return;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: true, cookie_flags: 'SameSite=None;Secure' });
    const script = document.createElement('script');
    script.id = 'ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(script);
  };

  const stopAnalytics = () => {
    window[`ga-disable-${GA_ID}`] = true;
    window.gtag = undefined; // main.js checks for gtag before sending events
    const host = location.hostname;
    document.cookie.split(';').map(cookie => cookie.split('=')[0].trim())
      .filter(name => name === '_ga' || name.startsWith('_ga_'))
      .forEach(name => ['', `; domain=${host}`, `; domain=.${host}`].forEach(domain => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain}; SameSite=None; Secure`;
      }));
  };

  const choose = choice => {
    saveChoice(choice);
    if (choice === 'accepted') startAnalytics(); else stopAnalytics();
    banner.remove();
    banner = null;
    if (opener) opener.focus();
    opener = null;
  };

  const showBanner = () => {
    if (banner) return;
    const privacy = document.querySelector('a[href$="privacy.html"]')?.getAttribute('href') || 'privacy.html';
    banner = document.createElement('section');
    banner.className = 'odh-consent';
    banner.setAttribute('aria-label', 'Analytics cookies');
    banner.innerHTML = `
      <p>Can I use Google Analytics cookies to see which pages are useful? They stay off unless you accept. <a href="${privacy}">Privacy notice</a></p>
      <div><button type="button" data-choice="rejected">Reject</button><button type="button" data-choice="accepted">Accept</button></div>`;
    banner.addEventListener('click', event => {
      const button = event.target.closest('[data-choice]');
      if (button) choose(button.dataset.choice);
    });
    document.body.prepend(banner);
  };

  const addStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
      .odh-consent{position:fixed;z-index:1000;left:16px;right:16px;bottom:16px;max-width:720px;margin:0 auto;padding:16px 20px;display:flex;gap:16px;align-items:center;justify-content:space-between;background:#fff;color:#16232F;border:1px solid #1F3A5F;border-radius:4px;box-shadow:0 8px 24px rgba(20,38,63,.2);font:400 .95rem/1.5 Inter,Arial,sans-serif}
      .odh-consent p{margin:0;color:#16232F}
      .odh-consent a{color:#00807f;text-decoration:underline}
      .odh-consent div{display:flex;gap:10px;flex-shrink:0}
      .odh-consent button{min-height:44px;min-width:96px;padding:8px 16px;background:#1F3A5F;color:#fff;border:0;border-radius:4px;font:600 .95rem Inter,Arial,sans-serif;cursor:pointer}
      .odh-consent button:focus-visible,.odh-cookie-settings:focus-visible{outline:3px solid #00A8A8;outline-offset:2px}
      .odh-cookie-settings{padding:0;background:none;border:0;color:#00807f;font:inherit;text-decoration:underline;cursor:pointer}
      .footer-bottom .odh-cookie-settings{color:#8FA3BC;text-decoration:none}
      @media (max-width:600px){.odh-consent{flex-direction:column;align-items:stretch}.odh-consent button{flex:1}}
      @media print{.odh-consent{display:none}}`;
    document.head.append(style);
  };

  const addSettingsLink = () => {
    const link = document.querySelector('.footer-bottom a[href$="privacy.html"], main > p > a[href$="privacy.html"]');
    if (!link) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'odh-cookie-settings';
    button.textContent = 'Cookie settings';
    link.after(' ', button);
  };

  const saved = readChoice();
  if (saved === 'accepted') startAnalytics();

  document.addEventListener('DOMContentLoaded', () => {
    addStyles();
    addSettingsLink();
    document.addEventListener('click', event => {
      const button = event.target.closest('.odh-cookie-settings');
      if (!button) return;
      showBanner();
      opener = button;
      banner.querySelector('button').focus();
    });
    if (!saved) {
      stopAnalytics(); // clears cookies set before consent was introduced
      showBanner();
    }
  });
})();
