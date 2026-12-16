// Texte du « Contrat d'abonnement Wafy Immo – Agences immobilières » fourni par MYCELIACORE.
// Ne pas reformuler : toute modification doit venir d'une nouvelle version du contrat.
export type ContractListItem = string | { text: string; sub: string[] };
export type ContractBlock = { p: string } | { h: string } | { ul: ContractListItem[] };
export interface ContractSection { title: string; blocks: ContractBlock[] }

export const CONTRACT_ARTICLES: ContractSection[] = [
  {
    "title": "Article 1 – Objet",
    "blocks": [
      {
        "p": "Le Prestataire met à disposition du Client la solution Wafy Immo. Il s'agit d'un CRM immobilier fondé sur l'intelligence artificielle. Il comprend, selon l'abonnement souscrit (Annexe 2) :"
      },
      {
        "ul": [
          "un agent IA conversationnel ;",
          "la qualification des prospects ;",
          "un catalogue de biens ;",
          "un agenda des visites ;",
          "des relances automatiques ;",
          "Wafy Studio IA."
        ]
      },
      {
        "p": "Le Prestataire fournit un outil technologique. Il n'est ni vendeur, ni bailleur, ni mandataire du Client. Il n'est partie à aucune opération immobilière entre le Client et ses prospects."
      },
      {
        "p": "Le contrat comprend les présentes conditions particulières et deux annexes : les Conditions Générales d'Utilisation (Annexe 1) et la fiche de souscription (Annexe 2). En cas de contradiction, les conditions particulières prévalent."
      }
    ]
  },
  {
    "title": "Article 2 – Offre souscrite",
    "blocks": [
      {
        "p": "Le Client choisit son abonnement, sa formule, ses options et sa date d'activation dans la fiche de souscription (Annexe 2)."
      },
      {
        "p": "Les tarifs, les quotas et les services inclus dans chaque abonnement sont indiqués dans la fiche de souscription (Annexe 2). Ils sont ceux en vigueur à la signature. Tous les prix sont exprimés hors taxes, TVA de 20 % en sus."
      }
    ]
  },
  {
    "title": "Article 3 – Durée et formules",
    "blocks": [
      {
        "p": "L'abonnement prend effet à la date d'activation. Deux formules sont proposées."
      },
      {
        "h": "Formule annuelle (formule de référence)"
      },
      {
        "ul": [
          "Engagement de 12 mois, avec une remise de 20 %.",
          "Redevance réglée en une fois, en début de période. Sur demande du Client, et sous réserve d'acceptation par le Prestataire, elle peut être échelonnée en 3 paiements au maximum.",
          "Période d'engagement ferme : 3 mois.",
          "Au-delà, le Client peut résilier. Les mois commencés sont alors facturés au tarif mensuel, sans remise. Le Prestataire rembourse la différence. En cas de paiement échelonné, les échéances restantes sont annulées et le solde est régularisé selon le même calcul."
        ]
      },
      {
        "h": "Formule mensuelle"
      },
      {
        "ul": [
          "Sans engagement de durée et sans remise.",
          "Redevance réglée en début de chaque mois.",
          "Résiliation possible à tout moment (article 5)."
        ]
      },
      {
        "p": "L'abonnement est reconduit tacitement dans la même formule : par période de 12 mois pour la formule annuelle, de mois en mois pour la formule mensuelle."
      },
      {
        "p": "Toute hausse de prix est notifiée par email au moins 30 jours avant la reconduction."
      }
    ]
  },
  {
    "title": "Article 4 – Facturation et paiement",
    "blocks": [
      {
        "ul": [
          "Formule annuelle : une facture est émise en début de période. La première est émise à la signature. En cas de paiement échelonné, un échéancier précise le montant de chaque paiement. Chaque échéance est réglée en début de mois.",
          "Formule mensuelle : une facture est émise en début de mois. Elle est réglée d'avance, en début de mois.",
          "Règlement par virement ou par chèque, selon les coordonnées indiquées sur la facture."
        ]
      },
      {
        "p": "En cas d'impayé, le Prestataire adresse une relance par email. Sans régularisation dans les 7 jours suivant la relance, il peut suspendre le service. Le service est réactivé dès réception du paiement."
      }
    ]
  },
  {
    "title": "Article 5 – Résiliation",
    "blocks": [
      {
        "h": "À l'initiative du Client"
      },
      {
        "ul": [
          "La demande se fait par email à resiliation@wafypro.ma. L'accusé de réception du Prestataire fait foi.",
          "Formule mensuelle : résiliation à tout moment, sans préavis. Tout mois commencé reste dû.",
          "Formule annuelle : résiliation possible après les 3 mois d'engagement ferme, dans les conditions de l'article 3. Le Client peut aussi refuser la reconduction, au moins 30 jours avant l'échéance."
        ]
      },
      {
        "h": "À l'initiative du Prestataire"
      },
      {
        "p": "Le Prestataire peut résilier le contrat en cas de manquement grave du Client, notamment :"
      },
      {
        "ul": [
          "un impayé de plus de 30 jours ;",
          "l'envoi de messages en masse à des contacts qui n'ont pas donné leur accord, par exemple à partir d'un fichier acheté ;",
          "la publication d'annonces fictives ou de faux prix destinés à attirer des contacts ;",
          "des contenus discriminatoires, par exemple un refus de location fondé sur l'origine ou la religion ;",
          "un usage qui entraîne des signalements répétés ou le blocage d'un numéro WhatsApp par Meta ;",
          "le partage ou la revente des accès à des personnes extérieures au Client ;",
          "toute tentative d'extraire massivement les données ou de contourner la sécurité de la Plateforme ;",
          "l'utilisation de la Plateforme pour une activité illicite."
        ]
      },
      {
        "p": "La résiliation prend effet 15 jours après une mise en demeure par email restée sans effet."
      },
      {
        "h": "Conservation des données"
      },
      {
        "p": "À aucun moment le Client ne perd ses données en résiliant. Le Prestataire les tient à sa disposition sur la plateforme. Le Client peut les exporter à tout moment pendant le contrat, et jusqu'à 90 jours après sa fin. Passé ce délai, elles sont supprimées définitivement."
      }
    ]
  },
  {
    "title": "Article 6 – Engagements du Prestataire",
    "blocks": [
      {
        "p": "Le Prestataire s'engage à :"
      },
      {
        "ul": [
          "fournir et maintenir le service ;",
          "assurer le support prévu par l'abonnement ;",
          "protéger les données du Client et en garantir la confidentialité."
        ]
      },
      {
        "p": "Il est tenu d'une obligation de moyens."
      }
    ]
  },
  {
    "title": "Article 7 – Engagements du Client",
    "blocks": [
      {
        "p": "Le Client s'engage à :"
      },
      {
        "ul": [
          "fournir des informations exactes sur ses biens et ses mandats ;",
          "ne contacter que des prospects ayant donné leur accord ;",
          "respecter les règles de Meta et de WhatsApp ;",
          "protéger ses identifiants ;",
          "régler les factures à leur échéance."
        ]
      }
    ]
  },
  {
    "title": "Article 8 – Données personnelles",
    "blocks": [
      {
        "p": "Les données du Client lui appartiennent. Biens, prospects, conversations : le Prestataire ne les utilise pas pour son propre compte. Il ne les vend pas et ne les partage avec aucun autre client. Le Client les conserve en cas de résiliation (article 5)."
      },
      {
        "p": "Au sens de la loi 09-08, le Client est responsable du traitement des données de ses prospects. Le Prestataire agit comme sous-traitant. Il traite ces données uniquement sur instruction du Client et pour exécuter le contrat. Il met en œuvre des mesures de sécurité techniques et organisationnelles adaptées."
      },
      {
        "p": "Les données sont hébergées au Maroc, chez NINDO HOST SARL (Nindohost), 66 avenue Mohammed V, 4e étage, n° 25, 90000 Tanger – RC Tanger 55741."
      },
      {
        "p": "Le Client accomplit, le cas échéant, ses propres formalités auprès de la CNDP. Le Prestataire a déposé sa déclaration auprès de la CNDP ; elle est en cours d'instruction."
      }
    ]
  },
  {
    "title": "Article 9 – Responsabilité",
    "blocks": [
      {
        "p": "La responsabilité du Prestataire est limitée aux sommes versées par le Client au cours des 12 derniers mois. Elle exclut les dommages indirects, comme une perte de chiffre d'affaires ou de clientèle."
      },
      {
        "p": "Les interruptions dues à Meta, à WhatsApp ou à un cas de force majeure ne sont pas imputables au Prestataire."
      }
    ]
  },
  {
    "title": "Article 10 – Dispositions diverses",
    "blocks": [
      {
        "ul": [
          "Le logiciel reste la propriété du Prestataire. Les données restent la propriété du Client.",
          "Chaque partie garde confidentiels les termes du contrat.",
          "Le contrat est régi par le droit marocain.",
          "En cas de litige, les parties recherchent d'abord une solution amiable pendant 30 jours. À défaut, le Tribunal de commerce de Casablanca est compétent."
        ]
      }
    ]
  }
];

export const CONTRACT_CGU: ContractSection[] = [
  {
    "title": "1. Définitions",
    "blocks": [
      {
        "ul": [
          "Plateforme : le service Wafy Immo.",
          "Utilisateur : tout collaborateur du Client disposant d'un accès.",
          "Prospect : contact pris en charge par l'agent IA et enregistré dans le CRM. Chaque prospect est comptabilisé une seule fois.",
          "Relance : message WhatsApp envoyé automatiquement, selon les scénarios activés par le Client.",
          {
            "text": "Wafy Studio IA : outils d'intelligence artificielle de création de contenus immobiliers. Ils comprennent :",
            "sub": [
              "Wafy Sejel : création automatique d'une fiche de bien à partir d'une annonce existante, d'une note vocale, de photos, d'une vidéo ou d'un PDF ;",
              "Retouche photo IA : suppression du mobilier sur les photos d'un bien."
            ]
          },
          "Crédit Wafy Studio IA : unité consommée à chaque utilisation de Wafy Studio IA. Une fiche de bien créée avec Wafy Sejel consomme 2 crédits. Une photo retouchée consomme 1 crédit. Les crédits inclus dépendent de l'abonnement (Annexe 2).",
          "Crédit prospects ou relances : unité achetée en recharge, au-delà des quotas inclus. Un crédit correspond à un prospect supplémentaire ou à une relance supplémentaire."
        ]
      }
    ]
  },
  {
    "title": "2. Accès et comptes",
    "blocks": [
      {
        "ul": [
          "Le Client peut créer plusieurs comptes Utilisateurs.",
          "Les identifiants sont personnels. Le Client est responsable des actions réalisées depuis ses comptes.",
          "Le Client signale sans délai toute utilisation non autorisée d'un compte.",
          "Le signataire déclare disposer du pouvoir d'engager le Client.",
          "Le Prestataire peut demander un justificatif d'identité et d'activité (RC, carte professionnelle). Il peut suspendre l'accès si les informations fournies sont manifestement inexactes."
        ]
      }
    ]
  },
  {
    "title": "3. Essai gratuit",
    "blocks": [
      {
        "p": "L'essai dure 7 jours ou couvre 30 prospects, selon la limite atteinte en premier. Il inclut jusqu'à 5 biens."
      },
      {
        "p": "L'essai est sans engagement. À son terme, l'accès est suspendu, sauf souscription."
      }
    ]
  },
  {
    "title": "4. Quotas et recharges",
    "blocks": [
      {
        "ul": [
          "Les quotas inclus dans l'abonnement sont renouvelés chaque mois. Ils ne sont pas reportables.",
          "Les recharges et packs de minutes sont prépayés, sans abonnement. Ils sont valables 3 mois à compter de l'achat.",
          "Ils sont consommés après les quotas inclus. Aucune recharge n'est automatique.",
          "Les appels de l'agent IA vocal ne consomment pas le quota de prospects."
        ]
      }
    ]
  },
  {
    "title": "5. Usage acceptable",
    "blocks": [
      {
        "p": "Sont interdits :"
      },
      {
        "ul": [
          "l'envoi de messages non sollicités ;",
          "les annonces fictives ou trompeuses ;",
          "les contenus illicites ou discriminatoires ;",
          "toute tentative de contourner la sécurité de la Plateforme ;",
          "l'extraction massive de données et l'usage de robots ou de scripts non autorisés ;",
          "la copie de la Plateforme ou de son interface pour créer un service concurrent."
        ]
      },
      {
        "p": "Le Client recueille l'accord de ses prospects avant toute relance. Il garantit :"
      },
      {
        "ul": [
          "disposer du droit de proposer chaque bien ;",
          "afficher un prix réel ;",
          "utiliser uniquement des photos et documents qu'il est autorisé à exploiter ;",
          "désactiver un bien dès qu'il n'est plus disponible."
        ]
      },
      {
        "p": "En cas de manquement, le Prestataire peut suspendre l'accès sans préavis."
      }
    ]
  },
  {
    "title": "6. WhatsApp et services tiers",
    "blocks": [
      {
        "p": "Le Client reste titulaire de ses numéros et de ses comptes Meta. La Plateforme s'appuie sur les services de Meta (WhatsApp, Facebook, Instagram)."
      },
      {
        "p": "Le Prestataire n'est pas responsable des changements de règles ou de tarifs de Meta, ni du blocage d'un numéro par Meta."
      }
    ]
  },
  {
    "title": "7. Agent IA",
    "blocks": [
      {
        "p": "Les réponses de l'agent IA reposent sur les informations fournies par le Client. Le Client les paramètre et les vérifie."
      },
      {
        "p": "L'agent ne prend aucun engagement au nom du Client (prix, réservation, mandat) sans sa validation. Une erreur reste possible : le Client vérifie les informations avant toute décision."
      },
      {
        "p": "Les contenus produits par l'agent IA ne constituent pas un conseil juridique, fiscal, financier ou notarial."
      }
    ]
  },
  {
    "title": "8. Disponibilité et support",
    "blocks": [
      {
        "p": "La Plateforme est accessible 24 h/24 et 7 j/7, hors maintenance. Les maintenances planifiées sont annoncées à l'avance."
      },
      {
        "p": "Le service peut aussi être interrompu en cas d'incident technique, de problème de sécurité ou d'indisponibilité d'un prestataire tiers (hébergeur, modèle d'IA, Meta)."
      },
      {
        "p": "Le support est assuré sur WhatsApp. Le délai de première réponse dépend de l'abonnement (Annexe 2)."
      }
    ]
  },
  {
    "title": "9. Données",
    "blocks": [
      {
        "p": "Les données du Client (biens, prospects, conversations) restent sa propriété exclusive."
      },
      {
        "p": "Le Prestataire les héberge de façon sécurisée. Il n'y accède que pour fournir le service et le support. Il ne les utilise jamais pour son propre compte. Il ne les vend pas et ne les partage avec aucun autre client ni aucun tiers."
      },
      {
        "p": "Seuls les prestataires techniques nécessaires au service y ont accès (hébergement, Meta, modèle d'IA). Ils sont tenus à la même confidentialité. Certains, notamment pour la messagerie et le modèle d'IA, sont situés hors du Maroc, dans l'Union européenne."
      },
      {
        "p": "Le Client peut exporter sa base à tout moment pendant le contrat, et jusqu'à 90 jours après sa fin. Elle est ensuite supprimée définitivement."
      }
    ]
  },
  {
    "title": "10. Modification des Conditions Générales d'Utilisation",
    "blocks": [
      {
        "p": "Toute modification est notifiée par email 30 jours avant son entrée en vigueur."
      },
      {
        "p": "Le Client qui la refuse peut résilier sans frais, y compris pendant une période d'engagement ferme."
      }
    ]
  },
  {
    "title": "11. Droit applicable",
    "blocks": [
      {
        "p": "Les présentes Conditions Générales d'Utilisation sont régies par le droit marocain. En cas de litige, les parties recherchent d'abord une solution amiable pendant 30 jours. À défaut, le Tribunal de commerce de Casablanca est compétent."
      },
      {
        "p": "Si une clause est déclarée nulle, les autres restent applicables."
      }
    ]
  }
];
