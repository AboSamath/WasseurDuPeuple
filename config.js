/* RÉGLAGES DE LA BOUTIQUE : tout ce qui change souvent est ici. */
window.BOUTIQUE = {
  // Numéro WhatsApp qui reçoit les commandes (format international, sans + ni espaces)
  whatsapp: "221773078523",

  // Frais de livraison en F CFA. null = « à voir avec le livreur », selon la position du client ; 0 = gratuite ; 500 = 500 F.
  fraisLivraison: null,

  // Montant minimum pour être livré, en F CFA (0 = pas de minimum)
  minimumLivraison: 0,

  // Moyens de paiement proposés : retirez ceux que la boutique n'accepte pas.
  paiements: ["Espèces", "Wave", "Orange Money"]
};
