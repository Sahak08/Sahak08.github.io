(() => {
  const labels = {
    hy: ['Գաղտնիության քաղաքականություն', 'Օգտագործման պայմաններ'],
    en: ['Privacy Policy', 'Terms & Conditions'],
    ru: ['Политика конфиденциальности', 'Условия использования'],
  };
  function selectLanguage(language) {
    const lang = Object.hasOwn(labels, language) ? language : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-language]').forEach(article => {
      article.hidden = article.dataset.language !== lang;
    });
    document.querySelectorAll('[data-lang]').forEach(link => {
      if (link.dataset.lang === lang) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-document-link]').forEach(link => {
      const privacy = link.dataset.documentLink === 'privacy';
      link.textContent = labels[lang][privacy ? 0 : 1];
      link.href = `${privacy ? 'privacy-policy.html' : 'terms.html'}?lang=${lang}`;
    });
    document.title = `${labels[lang][document.body.dataset.document === 'privacy' ? 0 : 1]} | Barakarak`;
  }
  function readLanguage() {
    selectLanguage(new URLSearchParams(location.search).get('lang') || location.hash.slice(1));
  }
  document.querySelectorAll('[data-lang]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const url = new URL(location.href);
      url.searchParams.set('lang', link.dataset.lang);
      url.hash = '';
      history.pushState(null, '', url);
      selectLanguage(link.dataset.lang);
    });
  });
  window.addEventListener('popstate', readLanguage);
  readLanguage();
})();
