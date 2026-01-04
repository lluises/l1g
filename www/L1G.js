/**
 * L1G
 * Automatic HTML translations.
 * The user language is detected from the browser preferences
 * If the translation is not available, defaults to window.DEFAULT_LANGUAGE or 'en'
 * To dynamicly translate, call L1G(language)
 *
 * @license http://www.apache.org/licenses/LICENSE-2.0 Apache-2.0
 *
 * @NOTICE: L1G by LluísE <https://kitsune.cat>
 *
 * DOCUMENTATION:
 *   https://l1g.kitsune.cat/
 *
 * MODIFICATIONS:
 *   ~ if you change this code, please add a comment here ~
 **/


((window, document, navigator) => {
  const default_activator_icon = 'https://l1g.kitsune.cat/icon.svg';

  const Config = {
    disable_onload: () => (window.L1G_DISABLE_ONLOAD || false),
    install_selector: () => (window.L1G_INSTALL_SELECTOR || false),
    cookie_name: () => (window.L1G_COOKIE || 'language'),
    default_language: () => (window.L1G_DEFAULT_LANGUAGE || 'en'),
    language_names: () => ({
      'en': 'English',
      'es': 'Castellano',
      'ca': 'Català',
      'ja': '日本語',
      ...(window.L1G_COOKIE || {})
    }),
  };

  function language_exists(lang) {
    return (document.querySelectorAll(`[l~="${lang}"]`).length > 0);
  }

  function L1G(language, force, set_cookie) {
    // Get the target language, if available in the HTML document
    let lang = language;
    if (!lang || !force) {
      const priority = [
        () => Cookies.get('language'),
        () => (navigator.language || '').split('_')[0],
        Config.default_language,
      ];
      let i = 0;
      while (i < priority.length && (!lang || !language_exists(lang)))
        lang = priority[i++]();
      lang = lang || 'en';
    }

    if (set_cookie)
      Cookies.add(Config.cookie_name(), lang, 365);

    // Hide all the text that is not of lang
    for (const elem of document.querySelectorAll('[l]')) {
      elem.style.display = elem.getAttribute('l').indexOf(lang) >= 0 ? 'revert' : 'none';
    }
  }

  function detect_available_languages() {
    /**
     * Returns an array of language codes sorted by full name (LANGUAGE_NAMES)
     **/
    const language_names = Config.language_names();
    const langs = new Set();
    for (const elem of document.querySelectorAll('[l]'))
      (elem.getAttribute('l')
       .toLowerCase()
       .split(' ')
       .filter(c => c.length == 2)
       .forEach(c => langs.add(c)));

    const sorted_langs = Array.from(langs);
    sorted_langs.sort((a, b) => (language_names[a]).localeCompare(language_names[b]));
    return sorted_langs;
  }

  function install_language_selector(parent_element) {
    // Detect languages
    const language_names = Config.language_names();
    const available_langs = detect_available_languages();

    // Inyect elements
    const parent = (parent_element
                    || document.querySelector('.l1g-selector')
                    || document.body);

    // Selector list container
    const cont = document.createElement('div');
    cont.className = 'l1g-selector-cont';
    cont.style.display = 'none';

    // Buttons
    function lbut_onclick() {
      const lang = this.language;
      L1G(lang, false, true);
      cont.style.display = 'none';
    }

    for (const lang of available_langs) {
      const lbut = document.createElement('button');
      lbut.innerText = language_names[lang];
      lbut.language  = lang;
      lbut.onclick   = lbut_onclick;
      lbut.className = 'l1g-selector-button';
      cont.appendChild(lbut);
    }

    // Activator
    let activator_text = parent.getAttribute('activator-text') || '';
    const activator = document.createElement('button');
    activator.className = 'l1g-selector-activator';
    activator.innerText = activator_text;
    activator.onclick = (() => {
      cont.style.display = (cont.style.display == 'none' ? 'flex' : 'none');
    });
    const icon_attr = parent.getAttribute('icon');
    if (icon_attr === undefined
        || icon_attr === null
        || ["", "none", "null"].indexOf(icon_attr.toLowerCase()) < 0) {
      const activator_icon = document.createElement('img');
      activator_icon.src = parent.getAttribute('icon') || default_activator_icon;
      activator.appendChild(activator_icon);
    }

    parent.appendChild(activator);
    parent.appendChild(cont);
  }

  // Export functions
  window.L1G = ((lang, force) => L1G(lang, force));

  // Onload events
  window.addEventListener('load', () => {
    // Translate
    if (! Config.disable_onload())
      L1G();

    // Language selector
    if (Config.install_selector() || document.querySelector('.l1g-selector'))
      install_language_selector();
  });

  // "Libraries" ///////////////////////////////////////////////////////////////

  // Cookies
  const Cookies = {
    add(name, value, days) {
      let expires = "";
      if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
      }
      document.cookie = name + "=" + (value || "")  + expires + "; path=/; SameSite=Lax";
    },
    get(name) {
      let nameEQ = name + "=";
      for (let c of document.cookie.split(';')) {
        while (c.charAt(0) == ' ')
          c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0)
          return c.substring(nameEQ.length, c.length);
      }
      return null;
    },
    remove(name) {   
      document.cookie = name+'=; Max-Age=-99999969;';
    },
  };
})(window, document, navigator);

/* This was L⁡1⁡G ;-)
 * @license-end
 */
