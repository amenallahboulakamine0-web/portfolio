// Shared editorial data. Each project owns its card, overview and technical view.
(function () {
  "use strict";
  window.PortfolioData = {
  "profile": {
    "name": "Amenallah Boulakamine",
    "tagline": "Bachelor Programmation Informatique — 2e année | Recherche d’alternance en développement",
    "portrait": "./images/hahi.jpg",
    "links": [
      {
        "label": "CV",
        "type": "cv"
      },
      {
        "label": "LinkedIn",
        "profileKey": "linkedin"
      },
      {
        "label": "GitHub",
        "profileKey": "github"
      }
    ],
    "email": "amenallahboulakamine0@gmail.com",
    "phone": "0745336254",
    "github": "https://github.com/amenallahboulakamine0-web",
    "linkedin": "https://www.linkedin.com/in/amenallah-boulakamine"
  },
  "cv": {
    "label": "Télécharger le CV",
    "href": "images/CV_Amenallah_Boulakamine.pdf",
    "filename": "CV_Amenallah_Boulakamine.pdf"
  },
  "recruitment": {
    "contract": "Alternance",
    "role": "Développement, idéalement full-stack",
    "location": "Île-de-France",
    "cta": "Alternance en développement · Île-de-France",
    "schedule": "Rythme d’alternance : 3 jours en entreprise et 2 jours à l’école."
  },
  "about": {
    "title": "À propos de moi",
    "subtitle": "Découvrez mon parcours, ma passion pour le développement et mes objectifs professionnels",
    "heading": "Du développement web aux systèmes",
    "paragraphs": [
      "En deuxième année de Bachelor Programmation Informatique à l’École 89, je recherche une alternance en développement en Île-de-France pour contribuer aux projets d’une équipe et progresser dans la pratique.",
      "Lors de mon stage chez WeDoConsulting, de juin à août 2026, j’ai travaillé sur un module de facturation électronique pour Odoo 19 : export XML TEIF, suivi des exports et signature électronique.",
      "Mes projets couvrent le web en JavaScript, la programmation système et réseau en C, et l’administration Linux. Je privilégie le full-stack et reste ouvert aux autres missions de développement en alternance."
    ]
  },
  "experience": {
    "title": "Mon expérience",
    "subtitle": "Développement backend en environnement professionnel",
    "items": [
      {
        "title": "Stagiaire développeur Odoo · WeDoConsulting",
        "meta": "Juin – août 2026 · Télétravail · Grombalia, Tunisie",
        "summary": "Portage et réimplémentation d’un module de facturation électronique d’Odoo 18 vers Odoo 19, sans accès au code source précédent.",
        "tags": [
          "Python / Odoo 19",
          "XML TEIF v1.9",
          "XMLDSIG / RSA-SHA256"
        ],
        "achievements": [
          "Développement de teif_invoice_export : exports XML individuels et groupés en ZIP",
          "Suivi des exports, régénération XML et filtres de recherche dans l’interface Odoo",
          "Signature avec certificats X.509 et validation automatisée de 27 contrôles XPath"
        ]
      }
    ]
  },
  "skills": {
    "title": "Mes compétences",
    "subtitle": "Trois réalisations pour voir comment j’utilise ces compétences.",
    "groups": [
      {
        "title": "Systèmes & programmation",
        "items": [
          {
            "label": "Langage C",
            "icon": "images/skills/c.svg"
          },
          {
            "label": "C#",
            "icon": "images/skills/csharp.svg"
          },
          {
            "label": "Rust",
            "icon": "images/skills/rust.svg"
          },
          {
            "label": "Linux",
            "icon": "images/skills/linux.svg"
          },
          {
            "label": "Bash / Shell",
            "icon": "images/skills/gnubash.svg"
          },
          {
            "label": "Sockets BSD",
            "icon": "images/skills/socketdotio.svg"
          }
        ]
      },
      {
        "title": "Backend & données",
        "items": [
          {
            "label": "Python",
            "icon": "images/skills/python.svg"
          },
          {
            "label": "Odoo 19",
            "icon": "images/skills/odoo.svg"
          },
          {
            "label": "PostgreSQL",
            "icon": "images/skills/postgresql.svg"
          },
          {
            "label": "XML / lxml",
            "icon": "images/skills/xml.svg"
          },
          {
            "label": "Merise",
            "icon": "images/skills/diagramsdotnet.svg"
          }
        ]
      },
      {
        "title": "Développement web",
        "items": [
          {
            "label": "HTML5 / CSS3",
            "icon": "images/skills/html5.svg"
          },
          {
            "label": "JavaScript (ES6+)",
            "icon": "images/skills/javascript.svg"
          },
          {
            "label": "PHP",
            "icon": "images/skills/php.svg"
          },
          {
            "label": "MySQL",
            "icon": "images/skills/mysql.svg"
          },
          {
            "label": "API REST",
            "icon": "images/skills/fastapi.svg"
          }
        ]
      },
      {
        "title": "Outils & infrastructure",
        "items": [
          {
            "label": "Git / GitHub",
            "icon": "images/skills/git.svg"
          },
          {
            "label": "Docker / VirtualBox",
            "icon": "images/skills/docker.svg"
          },
          {
            "label": "Makefile",
            "icon": "images/skills/gnu.svg"
          },
          {
            "label": "DBeaver / Figma",
            "icon": "images/skills/dbeaver.svg"
          },
          {
            "label": "TCP/IP / SSH",
            "icon": "images/skills/openssh.svg"
          },
          {
            "label": "nftables / fail2ban",
            "icon": "images/skills/linuxfoundation.svg"
          }
        ]
      }
    ],
    "featured": [
      {
        "label": "Programmation système en C",
        "proof": "Printf",
        "description": "Écrire des données formatées sur un descripteur de fichier.",
        "href": "index.html#projet-printf",
        "icon": "images/skills/c.svg"
      },
      {
        "label": "Programmation réseau",
        "proof": "Clavardage TCP",
        "description": "Faire communiquer plusieurs clients avec un serveur en C sous Linux.",
        "href": "index.html#projet-chat",
        "icon": "images/skills/socketdotio.svg"
      },
      {
        "label": "Modules Odoo en Python",
        "proof": "Stage chez WeDoConsulting",
        "description": "Exporter des factures au format XML TEIF dans Odoo 19.",
        "href": "index.html#experience",
        "icon": "images/skills/odoo.svg"
      }
    ]
  },
  "projects": {
    "title": "Mes projets",
    "subtitle": "Une sélection de travaux en développement web, en C et en infrastructure",
    "items": [
      {
        "id": "pokedex",
        "title": "Pokédex · Équipe et arène",
        "context": "Projet web",
        "image": {
          "src": "images/pokedex-cover.webp",
          "alt": "Logo Pokémon sur la couverture du Pokédex."
        },
        "tags": [
          "JavaScript",
          "IA de jeu",
          "PokéAPI"
        ],
        "description": "Explorez 508 Pokémon, testez les forces et les faiblesses de votre équipe de six, puis affrontez l’IA à trois niveaux de difficulté.",
        "links": [
          {
            "label": "Tester une équipe",
            "href": "https://amenallahboulakamine0-web.github.io/Pokedex-SPA/#tester",
            "action": true
          },
          {
            "label": "Jouer un combat",
            "href": "https://amenallahboulakamine0-web.github.io/Pokedex-SPA/#battle",
            "action": true
          },
          {
            "label": "Code source sur GitHub",
            "href": "https://github.com/amenallahboulakamine0-web/Pokedex-SPA"
          }
        ],
        "overview": {
          "problem": "Pour choisir six partenaires, un catalogue ne suffit pas. Le joueur doit savoir qui peut prendre un coup et avec quelle capacité riposter.",
          "built": "J’ai relié le Pokédex, les familles d’évolution, l’équipe sauvegardée, le testeur de types et une arène jouable à trois difficultés.",
          "tryIt": "Essayez Magnéti et Dracaufeu. Face à une attaque Sol, le premier subit un multiplicateur de 4 et le second est immunisé. Passez dans l’arène pour jouer un changement."
        },
        "technical": {
          "operation": "Le navigateur charge un catalogue local issu de PokéAPI. Les types, statistiques et capacités apprises de chaque espèce alimentent le testeur et les combats.",
          "decision": "Une seule table donne les multiplicateurs de type. Les trois IA choisissent parmi les mêmes actions et passent par le même moteur de dégâts.",
          "challenge": "Résoudre les changements avant les attaques, appliquer les dégâts à la nouvelle cible puis remplacer un Pokémon K.O. sans lui offrir un tour supplémentaire.",
          "verify": "Dans le dépôt, le test de régression compare le résultat du testeur et les PV réellement perdus après une attaque Sol. Il vérifie aussi la lecture d’une ancienne équipe."
        }
      },
      {
        "id": "chat",
        "title": "Clavardage TCP",
        "context": "Projet en C",
        "image": {
          "src": "images/chat-cover.webp",
          "alt": "Deux terminaux à écran ambre échangent un message privé."
        },
        "tags": [
          "C",
          "Sockets BSD",
          "TCP"
        ],
        "description": "Un serveur de discussion en C relie plusieurs terminaux Linux et permet les échanges privés par pseudonyme.",
        "links": [
          {
            "label": "Consulter le CV du projet",
            "href": "images/CV_Amenallah_Boulakamine.pdf"
          }
        ],
        "overview": {
          "problem": "Plusieurs personnes veulent discuter depuis leur terminal. Un message privé doit parvenir au bon interlocuteur, même quand d’autres clients sont connectés.",
          "built": "J’ai développé le serveur TCP et ses commandes. Un client choisit son pseudo avec /nick, consulte les utilisateurs avec /list et peut envoyer un message privé avec /wisp.",
          "tryIt": "Suivez le cas de trois clients dans les détails techniques pour voir la différence entre un message public et un message privé."
        },
        "technical": {
          "operation": "Le serveur gère plusieurs connexions TCP avec les sockets BSD sous Linux. Les commandes /nick, /wisp, /list et /kick agissent sur les clients connectés.",
          "decision": "Le destinataire d’un message privé est désigné par son pseudonyme. Le serveur doit retrouver la connexion correspondante pour transmettre le texte.",
          "challenge": "Garder la liste des pseudonymes cohérente après un changement de nom ou la déconnexion d’un client.",
          "verify": "Avec le serveur de l’école, ouvrez trois clients. Nommez-les Alice, Bob et Chloé. Envoyez un /wisp d’Alice à Bob, vérifiez que Chloé ne le reçoit pas, puis que /list reflète le départ de Bob."
        },
        "evidence": "Projet de l’École 89 · Présenté dans mon CV."
      },
      {
        "id": "debian",
        "title": "Infrastructure réseau Debian",
        "context": "Projet systèmes & réseaux",
        "image": {
          "src": "images/debian-cover.webp",
          "alt": "Quatre machines câblées dans un châssis ouvert."
        },
        "tags": [
          "Debian",
          "nftables",
          "SSH"
        ],
        "description": "Quatre machines virtuelles partagent un réseau privé avec attribution d’adresses, résolution de noms et journaux centralisés.",
        "links": [
          {
            "label": "Consulter le CV du projet",
            "href": "images/CV_Amenallah_Boulakamine.pdf"
          }
        ],
        "overview": {
          "problem": "Une petite équipe qui administre plusieurs machines a besoin d’adresses fiables, de noms faciles à retenir et d’un endroit où retrouver les événements.",
          "built": "J’ai configuré quatre VM Debian sur un réseau privé avec DHCP, DNS interne, accès SSH et journalisation centralisée.",
          "tryIt": "Suivez le trajet d’un client qui rejoint le réseau dans les détails techniques, depuis son bail DHCP jusqu’à sa première connexion par nom."
        },
        "technical": {
          "operation": "DHCP attribue une adresse au client. Le DNS interne résout les noms du réseau. L’IP forwarding et le NAT permettent le passage par la passerelle.",
          "decision": "J’ai configuré le filtrage et le NAT avec nftables et regroupé les journaux pour pouvoir suivre un même événement depuis un seul endroit.",
          "challenge": "Faire fonctionner le routage et les services internes tout en contrôlant les accès SSH. Le projet utilise aussi fail2ban pour protéger ces accès.",
          "verify": "Sur les VM, renouvelez un bail DHCP, résolvez un nom interne avec getent hosts, puis connectez-vous en SSH avec ce nom. Retrouvez la connexion dans le journal centralisé."
        },
        "evidence": "Projet de l’École 89 · Présenté dans mon CV."
      },
      {
        "id": "maze",
        "title": "Maze Solver",
        "context": "Projet académique en C",
        "image": {
          "src": "images/maze-cover.webp",
          "alt": "Labyrinthe de caractères verts sur un ancien écran."
        },
        "tags": [
          "C",
          "Algorithmique",
          "Mémoire"
        ],
        "description": "À partir d’un labyrinthe écrit dans un fichier texte, le programme en C lit la carte et y suit un parcours.",
        "links": [
          {
            "label": "Ouvrir les cartes d’exemple",
            "href": "https://git.ecole-89.com/eriizu/sample_mazes"
          },
          {
            "label": "Consulter le CV du projet",
            "href": "images/CV_Amenallah_Boulakamine.pdf"
          }
        ],
        "overview": {
          "problem": "Sur une carte texte, S marque le départ, G la sortie et # les murs. Le problème est de repérer un trajet en avançant d’une case à la fois, horizontalement ou verticalement.",
          "built": "J’ai écrit la lecture de la carte et le parcours de la grille en C. Le suivi de mur utilise la position et la direction courante pour choisir le déplacement suivant.",
          "tryIt": "Ouvrez les labyrinthes d’exemple. Sur la carte de 7 × 7, partez de S et suivez le mur à votre gauche. Comparez vos pas au tracé attendu dans les détails techniques."
        },
        "technical": {
          "operation": "Le programme lit la carte depuis un fichier et en affiche la largeur et la hauteur. Pendant le suivi de mur, les cases parcourues passent du point à l’espace, ce qui rend le trajet visible.",
          "decision": "Je manipule des coordonnées horizontales et verticales pendant le déplacement, puis je les convertis en indices pour accéder aux caractères du tampon.",
          "challenge": "La gauche dépend du sens de marche. Face au sud, tourner à gauche mène à droite de l’écran. Repasser par la même case après une impasse ne suffit pas à conclure que la sortie est inaccessible.",
          "verify": "Avec le rendu de l’école, compilez les sources puis lancez ./maze map.txt. Vérifiez la taille, les cases effacées et les murs intacts. Le sujet fournit aussi une carte bloquée dont le code de sortie attendu est 1."
        },
        "evidence": "Projet de l’École 89 · Présenté dans mon CV.",
        "example": {
          "title": "Comparer la carte et le tracé attendus",
          "text": "Entrée       Tracé attendu\n###S###      ###S###\n#...#.#      #.. # #\n###.#.#      ### # #\nG.#...#      G #   #\n#.###.#      # ### #\n#.....#      #     #\n#######      #######\n\nwidth: 7, height: 7"
        }
      },
      {
        "id": "printf",
        "title": "Printf · stu_dprintf",
        "context": "Projet académique en C",
        "image": {
          "src": "images/printf-cover.webp",
          "alt": "Terminal affichant le code, la compilation et la sortie d’un programme C."
        },
        "tags": [
          "C",
          "stdarg",
          "Criterion"
        ],
        "description": "Une fonction en C transforme un format et ses arguments en octets écrits dans un terminal ou un fichier.",
        "links": [
          {
            "label": "Lire le sujet de printf",
            "href": "https://subjects.microslop.fr/contenu/005/projet-1-printf/"
          },
          {
            "label": "Consulter le CV du projet",
            "href": "images/CV_Amenallah_Boulakamine.pdf"
          }
        ],
        "overview": {
          "problem": "Pour écrire « score = 42 » dans un journal, un programme doit convertir le nombre en texte et l’insérer au bon endroit.",
          "built": "J’ai réimplémenté une fonction d’affichage formaté avec un descripteur de destination. Elle traite notamment les chaînes, les entiers et les conversions de base.",
          "tryIt": "Dans les détails techniques, comparez le texte affiché et le nombre renvoyé pour 12 suivi d’un retour à la ligne. Le sujet complet donne aussi un exemple qui sépare la sortie normale et la sortie d’erreur."
        },
        "technical": {
          "operation": "stu_dprintf(int fd, const char *pattern, ...) lit le format, récupère les valeurs avec stdarg et écrit sur le descripteur fd. Son contrat est de renvoyer le nombre de caractères écrits.",
          "decision": "Le descripteur de fichier est passé à la fonction. Le même format peut donc servir pour une sortie au terminal ou dans un fichier de test.",
          "challenge": "Consommer exactement le bon argument à chaque conversion. Le format %% produit le caractère % sans lire d’argument.",
          "verify": "Avec le dépôt de l’école, make doit produire printf.a et ut.out. Lancez les tests Criterion avec ./ut.out. Pour vérifier le contrat à la main, capturez les octets écrits dans un fichier et comparez leur nombre à la valeur de retour."
        },
        "evidence": "Projet de l’École 89 · Présenté dans mon CV.",
        "example": {
          "title": "Voir deux appels et leurs résultats attendus",
          "text": "stu_dprintf(1, \"%d\\n\", 12)\nSortie : 12 puis un saut de ligne\nRetour attendu : 3\n\nstu_dprintf(1, \"%s %d %x %%\", \"score\", 42, 42)\nSortie : score 42 2a %\nRetour attendu : 13"
        }
      }
    ]
  },
  "certificates": {
    "title": "Mes Certificats",
    "subtitle": "Mes certifications et formations en développement web",
    "items": [
      {
        "title": "Responsive Web Design",
        "description": "Certification validant mes compétences en développement front-end avec HTML et CSS",
        "image": "./images/ec2.png",
        "link": {
          "label": "Voir le certificat en plein écran",
          "href": "./images/ec2.png"
        }
      },
      {
        "title": "Javascript Algorithms and Data Structures",
        "description": "Formation approfondie en JavaScript, incluant les concepts avancés et les bonnes pratiques",
        "image": "./images/cerrtif.png",
        "link": {
          "label": "Voir le certificat en plein écran",
          "href": "./images/cerrtif.png"
        }
      }
    ]
  },
  "contact": {
    "title": "Contactez-moi",
    "subtitle": "Vous recrutez un développeur en alternance en Île-de-France ? Contactez-moi pour en discuter.",
    "links": [
      {
        "label": "LinkedIn",
        "profileKey": "linkedin"
      },
      {
        "label": "GitHub",
        "profileKey": "github"
      }
    ],
    "map": "https://www.openstreetmap.org/relation/8649"
  },
  "education": [
    {
      "school": "École 89 — École Deep Tech",
      "qualification": "Bachelor Programmation Informatique",
      "location": "Paris",
      "dates": "2025 – en cours",
      "year": 2
    },
    {
      "school": "Lycée de Grombalia",
      "qualification": "Baccalauréat Sciences Techniques",
      "location": "Tunisie",
      "dates": "2021 – 2025"
    }
  ],
  "languages": [
    {
      "name": "Arabe",
      "level": "Langue maternelle"
    },
    {
      "name": "Anglais",
      "level": "C1"
    },
    {
      "name": "Français",
      "level": "B2"
    },
    {
      "name": "Allemand",
      "level": "A1"
    }
  ],
  "methodology": [
    "POO",
    "Algorithmique",
    "Résolution de problèmes",
    "Tests",
    "Travail en équipe"
  ],
  "additionalProjects": [
    {
      "title": "Cash Register",
      "href": "https://amenallahboulakamine0-web.github.io/cash-register/"
    },
    {
      "title": "Démineur",
      "href": "https://amenallahboulakamine0-web.github.io/demo/"
    },
    {
      "title": "Piano Tiles",
      "href": "https://amenallahboulakamine0-web.github.io/piano-tiles/"
    }
  ]
};
})();
