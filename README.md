# Le grand jeu du Réveillon

## Lancer la partie

1. Sur le navigateur qui affichera la télé, ouvrir [Administration](https://tommybrd.github.io/grand-jeu-reveillon/#arbitre) avant l’arrivée des invités.
2. Déplier « Connecter mon téléphone admin » et scanner le QR privé avec le téléphone de l’organisateur. Toute personne possédant ce lien peut gérer cette partie.
3. Dans le même onglet, choisir « Voir l’écran télé ». Garder cet onglet ouvert. Chaque rechargement crée une nouvelle session et nécessite de scanner à nouveau les codes.
4. Les invités scannent le QR de la télé pour envoyer un événement. Le rebondissement s’applique immédiatement. En cas d’erreur, ouvrir **Journal** dans l’administration et toucher **Annuler** sur la ligne concernée. Les points et les jokers sont recalculés.

## Fonctionnement

La télé conserve les données dans son navigateur (localStorage). Un autre appareil qui ouvre directement #arbitre démarre sa propre partie. Le contrôle de la partie existante exige le lien privé ou l’accès au navigateur hôte. Garder cet appareil sous contrôle.

Les onglets du même navigateur communiquent avec BroadcastChannel. Pour les téléphones, PeerJS Cloud assure la mise en relation et WebRTC transporte les messages. Prévoir une connexion Internet, de préférence le même Wi-Fi, et tester les appareils avant la soirée. Certains réseaux bloquent WebRTC. Si la connexion échoue, saisir les événements sur l’appareil hôte dans un autre onglet #arbitre.

## Fichiers

- index.html contient les vues TV, administration et envoi.
- vendor contient PeerJS 1.5.5 et qrcode-generator 2.0.4, sous licence MIT.
- media/credits.txt donne les crédits de la vidéo de cheminée.
- avatars contient les médaillons des invités. Sur macOS, toon2.js permet de créer un effet dessin animé avec CoreImage et Vision.

Les défis XS, S, M et L valent respectivement 1, 2, 4 et 6 points par défaut.
