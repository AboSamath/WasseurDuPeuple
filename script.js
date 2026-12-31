(function () {
  "use strict";
  const B = window.BOUTIQUE, MENU = window.MENU;
  const $ = id => document.getElementById(id);
  const F = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0F";
  const produits = {};
  MENU.forEach(r => r.produits.forEach(p => (produits[p.id] = p)));

  /* ---------- Dessin des verres ---------- */
  let n = 0;
  const FEUILLES = '<path d="M0 0C-6-14 12-20 6-38C20-26 16-10 0 0Z"/><path d="M4 0C8-12 22-12 24-24C34-12 20 0 4 0Z"/>';
  const marque = y => `<circle cx="60" cy="${y}" r="17" fill="#fff"/><g fill="#0A6B35" transform="translate(54 ${y + 11}) scale(.6)">${FEUILLES}</g>`;
  function verre(p) {
    const g = "liq" + n++, c = p.couleurs;
    if (p.verre === "chaud") return `<svg viewBox="0 0 120 170" aria-hidden="true">
      <g fill="#9CCB9F" transform="translate(50 52)">${FEUILLES}</g>
      <path d="M26 66H94L86 170H34Z" class="trait" fill="#fff" stroke-width="3"/>
      <path d="M29.5 98H90.5L87 146H33Z" fill="${c[0]}"/>
      ${marque(122)}
      <rect class="couvercle" x="21" y="58" width="78" height="11" rx="5"/></svg>`;
    const stops = c.map((x, i) => `<stop offset="${c.length > 1 ? i / (c.length - 1) : 0}" stop-color="${x}"/>`).join("");
    const glacons = p.onctueux
      ? '<path d="M27 64C27 40 46 46 50 34C58 22 78 36 76 46C92 44 94 54 93 64Z" class="trait" fill="#FFF3E4" stroke-width="3"/>'
      : '<g fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="2"><rect x="38" y="72" width="20" height="20" rx="4" transform="rotate(-12 48 82)"/><rect x="62" y="80" width="19" height="19" rx="4" transform="rotate(16 71 89)"/><rect x="44" y="98" width="17" height="17" rx="4" transform="rotate(24 52 106)"/></g>';
    return `<svg viewBox="0 0 120 170" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs>
      <path d="M66 150L82 14L98 6" class="paille" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M22 50H98L87 170H33Z" fill="#fff"/><path d="M24 64H96L87 170H33Z" fill="url(#${g})"/>
      ${glacons}${p.menthe ? `<g class="menthe" transform="translate(38 62)">${FEUILLES}</g>` : ""}
      <path d="M22 50H98L87 169H33Z" class="trait" fill="none" stroke-width="3" stroke-linejoin="round"/>
      ${marque(140)}
      <rect class="couvercle" x="17" y="46" width="86" height="7" rx="3.5"/></svg>`;
  }
  $("comptoir").innerHTML = ["wass-simple", "degrade", "mojito", "mangue-passion"]
    .filter(id => produits[id]).map(id => verre(produits[id])).join("");

  /* ---------- Panier : { "produit|indexOption": quantité } ---------- */
  const CLE = "wasseur-panier";
  let panier = {};
  try {
    const lu = JSON.parse(localStorage.getItem(CLE)) || {};
    Object.keys(lu).forEach(k => { if (article(k) && Number.isInteger(lu[k]) && lu[k] > 0) panier[k] = Math.min(lu[k], 99); });
  } catch (e) { /* stockage indisponible : panier en mémoire */ }

  function article(k) {
    const [id, i] = k.split("|"), p = produits[id], o = p && p.options[i];
    return o && o.prix != null ? { p, o, nom: p.nom + (o.nom ? ", " + o.nom.toLowerCase() : "") } : null;
  }
  function changer(k, d) {
    const q = Math.max(0, Math.min(99, (panier[k] || 0) + d));
    if (q) panier[k] = q; else delete panier[k];
    try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) {}
    $("annonce").textContent = article(k).nom + " : " + q + " dans la commande";
    afficher();
  }
  const sousTotal = () => Object.keys(panier).reduce((s, k) => s + article(k).o.prix * panier[k], 0);
  const compteur = k => `<div class="compte" data-k="${k}"><button type="button" class="moins" data-d="-1" aria-label="Retirer : ${article(k).nom}">−</button><output></output><button type="button" class="plus" data-d="1" aria-label="Ajouter : ${article(k).nom}">+</button></div>`;

  /* ---------- Menu ---------- */
  $("rayons").innerHTML = MENU.map(r => `<a href="#${r.id}">${r.titre}</a>`).join("");
  $("etageres").innerHTML = MENU.map(r => `<section class="rayon" id="${r.id}"><h3>${r.titre}</h3><ul class="etagere">${r.produits.map(p =>
    `<li class="produit"><div class="pose">${verre(p)}</div><h4>${p.nom}</h4>${p.options.map((o, i) => o.prix == null
      ? '<div class="option">Prix au comptoir</div>'
      : `<div class="option"><span>${o.nom ? `<small>${o.nom}</small>` : ""}<b>${F(o.prix)}</b></span>${compteur(p.id + "|" + i)}</div>`).join("")}</li>`).join("")}</ul></section>`).join("");

  document.addEventListener("click", e => {
    const b = e.target.closest(".compte button");
    if (!b) return;
    const k = b.parentNode.dataset.k, liste = !!b.closest("#lignes");
    changer(k, Number(b.dataset.d));
    if (liste) { // la liste est redessinée : on garde le focus au même endroit
      const suivant = $("lignes").querySelector(`[data-k="${k}"] [data-d="${b.dataset.d}"]`);
      (suivant || $("fermer")).focus();
    } else if (b.hidden) b.parentNode.querySelector(".plus").focus();
  });

  /* ---------- Affichage ---------- */
  const form = $("formulaire");
  const mode = () => form.elements.mode.value;
  function afficher() {
    const cles = Object.keys(panier), nb = cles.reduce((s, k) => s + panier[k], 0), st = sousTotal();
    $("lignes").innerHTML = cles.map(k => `<li><span><b>${article(k).nom}</b><small>${F(article(k).o.prix * panier[k])}</small></span>${compteur(k)}</li>`).join("");
    document.querySelectorAll(".compte").forEach(c => {
      const q = panier[c.dataset.k] || 0;
      c.querySelector("output").textContent = q || "";
      c.querySelector("output").hidden = c.querySelector(".moins").hidden = !q;
    });
    $("ouvrir").hidden = !nb;
    $("panier-resume").textContent = nb + (nb > 1 ? " boissons, " : " boisson, ") + F(st);
    $("vide").hidden = !!nb;
    $("suite").hidden = !nb;

    const liv = mode() === "livraison", frais = B.fraisLivraison;
    $("bloc-adresse").hidden = !liv;
    $("bloc-heure").hidden = form.elements.quand.value !== "heure";
    const ligne = (a, b, c) => `<div${c ? ' class="somme"' : ""}><dt>${a}</dt><dd>${b}</dd></div>`;
    $("total").innerHTML = (liv ? ligne("Boissons", F(st)) + ligne("Livraison", frais == null ? "à voir avec le livreur" : frais ? F(frais) : "gratuite") : "")
      + ligne(liv && frais == null ? "Total hors livraison" : "Total", F(st + (liv && frais ? frais : 0)), true);
  }

  $("paiements").insertAdjacentHTML("beforeend", B.paiements.map((p, i) =>
    `<label><input type="radio" name="paiement" value="${p}"${i ? "" : " checked"}><span>${p}</span></label>`).join(""));
  form.addEventListener("change", afficher);

  /* ---------- Fenêtre de commande ---------- */
  const fenetre = $("commande");
  const etape = envoi => { form.hidden = envoi; $("envoi").hidden = !envoi; fenetre.scrollTop = 0; };
  $("ouvrir").addEventListener("click", () => { etape(false); fenetre.showModal(); document.documentElement.style.overflow = "hidden"; });
  $("fermer").addEventListener("click", () => fenetre.close());
  fenetre.addEventListener("click", e => { if (e.target === fenetre) fenetre.close(); });
  fenetre.addEventListener("close", () => { document.documentElement.style.overflow = ""; });

  /* ---------- Position (seulement à la demande) ---------- */
  let position = null;
  $("position").addEventListener("click", () => {
    const etat = $("position-etat");
    if (position) { position = null; etat.textContent = "Position retirée."; $("position").textContent = "Joindre ma position"; return; }
    if (!navigator.geolocation) { etat.textContent = "Ce navigateur ne donne pas la position. Indiquez un repère précis."; return; }
    etat.textContent = "Recherche de votre position…";
    navigator.geolocation.getCurrentPosition(p => {
      position = p.coords.latitude.toFixed(6) + "," + p.coords.longitude.toFixed(6);
      etat.textContent = "Position jointe à la commande.";
      $("position").textContent = "Retirer ma position";
    }, () => { etat.textContent = "Position introuvable. Autorisez la localisation ou indiquez un repère précis."; },
    { enableHighAccuracy: true, timeout: 15000 });
  });

  /* ---------- Envoi ---------- */
  const val = c => form.elements[c].value.trim();
  function verifier() {
    const liv = mode() === "livraison", chiffres = val("tel").replace(/\D/g, "");
    const err = {
      nom: val("nom") ? "" : "Indiquez votre nom.",
      tel: chiffres.length >= 9 && chiffres.length <= 15 ? "" : "Indiquez un numéro complet, par exemple 77 123 45 67.",
      quartier: !liv || val("quartier") ? "" : "Indiquez votre quartier.",
      repere: !liv || val("repere") || position ? "" : "Ajoutez un repère ou joignez votre position.",
      heure: val("quand") !== "heure" || val("heure") ? "" : "Choisissez une heure."
    };
    let premier = null;
    Object.keys(err).forEach(c => {
      $("err-" + c).textContent = err[c];
      form.elements[c].setAttribute("aria-invalid", err[c] ? "true" : "false");
      if (err[c] && !premier) premier = form.elements[c];
    });
    const manque = liv ? B.minimumLivraison - sousTotal() : 0;
    $("err-general").textContent = manque > 0 ? "Ajoutez " + F(manque) + " de boissons pour être livré, ou choisissez « À emporter »." : "";
    if (premier) premier.focus();
    return !premier && manque <= 0;
  }
  function message() {
    const liv = mode() === "livraison", frais = B.fraisLivraison, st = sousTotal();
    return [
      "Bonjour, je voudrais commander :", "",
      ...Object.keys(panier).map(k => `• ${panier[k]} x ${article(k).nom} : ${F(article(k).o.prix * panier[k])}`), "",
      liv ? "Livraison : " + (frais == null ? "à voir avec le livreur" : frais ? F(frais) : "gratuite") : "À emporter",
      `*Total${liv && frais == null ? " hors livraison" : ""} : ${F(st + (liv && frais ? frais : 0))}*`, "",
      "Nom : " + val("nom"), "Téléphone : " + val("tel"),
      liv && "Quartier : " + val("quartier"),
      liv && val("repere") && "Repère : " + val("repere"),
      liv && position && "Position : https://maps.google.com/?q=" + position,
      "Pour quand : " + (val("quand") === "heure" ? val("heure") : "dès que possible"),
      "Paiement : " + form.elements.paiement.value,
      val("note") && "Précision : " + val("note")
    ].filter(l => typeof l === "string").join("\n").trim();
  }
  let texte = "";
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!Object.keys(panier).length || !verifier()) return;
    texte = message();
    const url = "https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(texte);
    $("rouvrir").href = url;
    $("copier").textContent = "Copier le message";
    etape(true);
    $("rouvrir").focus();
    window.open(url, "_blank"); // si le navigateur bloque, le bouton « Ouvrir WhatsApp » reste là
  });
  $("copier").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(texte); $("copier").textContent = "Message copié"; }
    catch (e) { $("copier").textContent = "Copie impossible, utilisez WhatsApp"; }
  });
  $("modifier").addEventListener("click", () => etape(false));
  $("terminer").addEventListener("click", () => {
    panier = {};
    try { localStorage.removeItem(CLE); } catch (e) {}
    form.elements.note.value = "";
    afficher();
    fenetre.close();
  });

  /* ---------- Jour / nuit ---------- */
  const racine = document.documentElement;
  function theme(t) {
    const nuit = t === "nuit";
    racine.dataset.theme = t;
    $("theme").setAttribute("aria-pressed", nuit);
    $("meta-schema").content = nuit ? "dark only" : "light only";
    $("meta-couleur").content = nuit ? "#041A11" : "#0A6B35";
  }
  theme(racine.dataset.theme === "nuit" ? "nuit" : "jour");
  $("theme").addEventListener("click", () => {
    const t = racine.dataset.theme === "nuit" ? "jour" : "nuit";
    theme(t);
    try { localStorage.setItem("wasseur-theme", t); } catch (e) {}
  });

  /* ---------- Catégorie en cours ---------- */
  const liens = [...document.querySelectorAll(".rayons a")];
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    liens.forEach(a => {
      const actif = a.hash === "#" + e.target.id;
      if (actif) { a.setAttribute("aria-current", "true"); $("rayons").scrollTo({ left: a.offsetLeft - 20 }); }
      else a.removeAttribute("aria-current");
    });
  }), { rootMargin: "-20% 0px -75% 0px" });
  document.querySelectorAll(".rayon").forEach(s => obs.observe(s));

  // Fond uni sous les catégories seulement quand la barre est collée en haut
  new IntersectionObserver(([e]) => $("rayons").classList.toggle("colle", !e.isIntersecting && e.boundingClientRect.top < 0))
    .observe(document.querySelector(".menu h2"));

  afficher();
  // Les anciens liens directs (#wass, #composes…) visent des sections créées ci-dessus.
  if (location.hash.length > 1) { const c = $(decodeURIComponent(location.hash.slice(1))); if (c) c.scrollIntoView(); }
})();
