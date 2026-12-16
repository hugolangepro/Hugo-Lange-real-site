/* mesure.js — marqueurs d'audience communs aux sites voici (Soleil, Horizon, Tempête, Funk Factory).
   Chargé seulement quand un identifiant Umami est renseigné dans le générateur du site.
   Ne dépose aucun cookie et n'envoie rien tant qu'Umami n'est pas chargé.

   Événements envoyés à Umami (nom → données) :
     clic-telephone      page
     clic-mail           page
     clic-whatsapp       page
     clic-contact        page, bouton     (tout lien interne vers contact / devis)
     lien-sortant        page, vers       (Instagram, YouTube, mariages.net…)
     lecture-video       page, video
     formulaire-commence page
     champ-invalide      page, champ      (le navigateur a refusé l'envoi : champ manquant ou mal rempli)
     demande-envoyee     page             (Formspree a accepté la demande)
     formulaire-erreur   page             (Formspree a refusé ou le réseau a coupé)
     lecture-75          page             (le visiteur a lu les trois quarts de la page)
   Un élément peut porter data-mesure="nom-evenement" pour un marqueur sur mesure. */
(function () {
  'use strict';
  var d = document, w = window;

  function page() { return location.pathname; }
  function t(nom, data) {
    try {
      var o = { page: page() };
      if (data) for (var k in data) o[k] = data[k];
      if (w.umami && typeof w.umami.track === 'function') w.umami.track(nom, o);
    } catch (e) { /* la mesure ne doit jamais casser le site */ }
  }
  w.mesure = t;

  function texte(el) {
    return ((el.getAttribute('aria-label') || el.textContent || '') + '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  /* Clics : téléphone, mail, WhatsApp, liens sortants, boutons de contact. */
  d.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a,button,[data-mesure]') : null;
    if (!el) return;
    var perso = el.getAttribute('data-mesure');
    if (perso) { t(perso, { bouton: texte(el) }); return; }
    if (el.tagName !== 'A') return;
    var href = el.getAttribute('href') || '';
    if (/^tel:/i.test(href)) { t('clic-telephone'); return; }
    if (/^mailto:/i.test(href)) { t('clic-mail'); return; }
    if (/wa\.me|whatsapp\.com/i.test(href)) { t('clic-whatsapp'); return; }
    var u;
    try { u = new URL(href, location.href); } catch (_) { return; }
    if (!/^https?:$/.test(u.protocol)) return;
    if (u.host !== location.host) { t('lien-sortant', { vers: u.host.replace(/^www\./, '') }); return; }
    if (/contact|devis|reserv|book/i.test(u.pathname + u.hash) && u.pathname !== location.pathname) {
      t('clic-contact', { bouton: texte(el) });
    }
  }, true);

  /* Vidéos YouTube / Vimeo, une seule fois par lecteur.
     1. Façade : le site insère le lecteur au clic (autoplay=1).
     2. Lecteur déjà présent : le clic dedans fait perdre le focus à la page. */
  var vues = [];
  function idVideo(src) {
    var m = /(?:embed\/|video\/)([\w-]{6,})/.exec(src || '');
    return m ? m[1] : 'inconnue';
  }
  function video(f) {
    if (!f || vues.indexOf(f) >= 0) return;
    if (!/youtube|vimeo/i.test(f.src || '')) return;
    vues.push(f);
    t('lecture-video', { video: (f.title || idVideo(f.src)).slice(0, 60) });
  }
  if ('MutationObserver' in w) {
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          var fs = n.tagName === 'IFRAME' ? [n] : [].slice.call(n.querySelectorAll ? n.querySelectorAll('iframe') : []);
          fs.forEach(function (f) { if (/autoplay=1/.test(f.src || '')) video(f); });
        });
      });
    }).observe(d.documentElement, { childList: true, subtree: true });
  }
  w.addEventListener('blur', function () {
    setTimeout(function () {
      var a = d.activeElement;
      if (a && a.tagName === 'IFRAME') video(a);
    }, 0);
  });

  /* Formulaires : début de saisie, champs refusés, résultat de l'envoi Formspree. */
  var commence = false, invalides = {};
  d.addEventListener('focusin', function (e) {
    if (commence || !e.target.form) return;
    commence = true;
    t('formulaire-commence');
  });
  d.addEventListener('invalid', function (e) {
    var n = (e.target && (e.target.name || e.target.id)) || 'champ';
    if (invalides[n]) return;
    invalides[n] = 1;
    t('champ-invalide', { champ: n });
  }, true);
  if (w.fetch) {
    var f0 = w.fetch;
    w.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var p = f0.apply(this, arguments);
      if (/formspree\.io\/f\//.test(url)) {
        p.then(function (r) { t(r.ok ? 'demande-envoyee' : 'formulaire-erreur'); },
               function () { t('formulaire-erreur'); });
      }
      return p;
    };
  }

  /* Lecture : trois quarts de la page atteints, une fois par page. */
  var lu = false;
  function scroll() {
    if (lu) return;
    var h = d.documentElement.scrollHeight - w.innerHeight;
    if (h > 400 && w.scrollY / h >= 0.75) { lu = true; t('lecture-75'); w.removeEventListener('scroll', scroll); }
  }
  w.addEventListener('scroll', scroll, { passive: true });
})();
