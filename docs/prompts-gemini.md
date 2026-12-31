# Prompts Gemini : fonds et décors

Direction « Méditerranée brute » : l'IA fait le décor, jamais le contenu. Les captures collées dans les écrans sont les vraies captures des projets.

## Mode d'emploi

1. Ouvre une seule conversation Gemini pour toutes les images : le style restera plus régulier.
2. Commence par `fond-accueil`. S'il te plaît, continue avec les autres.
3. Télécharge chaque image en taille d'origine, sans la recadrer ni en faire une capture d'écran.
4. Renomme-la comme indiqué (`.png` ou `.webp`) et dépose-la dans `sources-gemini/` (dossier ignoré par Git).

| Fichier | Emplacement | Format |
|---|---|---|
| `fond-accueil.png` | Haut de l'accueil, derrière ton nom | 16:9 |
| `fond-apropos.png` | Haut de la page À propos | 16:9 |
| `fond-contact.png` | Page Contact et bas de l'accueil | 16:9 |
| `decor-sillage.png` | Projet Maison Sillage | 3:2 |
| `decor-swell.png` | Projet SWELL | 3:2 |
| `decor-ctf.png` | Projet Plateforme CTF | 3:2 |
| `decor-dominion.png` | Projet Dominion Seaside | 3:2 |

## Les fonds

Du texte passe par-dessus : la partie gauche doit rester calme.

### fond-accueil

> Photographie en format paysage 16:9. Surface de la mer Méditerranée vue du dessus, en plongée verticale, bleu profond proche de #0f4c81. Les deux tiers gauches sont calmes et presque unis, avec de très légères ondulations. Dans le tiers droit, une houle douce accroche des reflets dorés de fin d'après-midi. Rendu de pellicule Kodak Portra 400, grain fin, couleurs chaudes et lumineuses. Pas de plage, pas de bateau, pas d'écume blanche, aucune personne, aucun texte, aucun logo, aucun cadre.

### fond-apropos

> Photographie en format paysage 16:9. Mur méditerranéen enduit à la chaux ocre, couleur proche de #e3a93c, vu parfaitement de face. Les deux tiers gauches sont unis et bien éclairés, avec seulement la matière de l'enduit. Dans le tiers droit, l'ombre nette et oblique d'un volet à persiennes et de quelques feuilles d'olivier. Soleil doré de fin d'après-midi, pellicule Kodak Portra 400, grain fin. Pas de fenêtre, pas d'objet, aucune personne, aucun texte, aucun logo, aucun cadre.

### fond-contact

> Photographie en format paysage 16:9. Mur méditerranéen enduit terracotta, couleur proche de #b0442a, vu parfaitement de face. Les deux tiers gauches sont unis, sans tache claire, avec seulement la matière de l'enduit. Dans le tiers droit, l'ombre douce d'une branche de pin parasol. Soleil doré de fin d'après-midi, pellicule Kodak Portra 400, grain fin. Pas de fenêtre, pas d'objet, aucune personne, aucun texte, aucun logo, aucun cadre.

## Les décors de projet

L'écran doit être blanc, entier et dégagé : la vraie capture y sera collée.

### decor-sillage

> Photographie en format paysage 3:2. Un ordinateur portable ouvert, sans marque, posé sur une table en pierre calcaire claire, dans une cour méditerranéenne. Autour, à distance de l'écran : un citron coupé, un brin de lavande, un petit flacon en verre sans étiquette. Fond de mur à la chaux légèrement flou. L'écran est au format 16:9, occupe plus de la moitié de la largeur de l'image, est vu presque de face, et affiche un blanc uni, sans reflet ni ombre. Ses quatre coins sont visibles et rien ne passe devant. Soleil doré, ombres nettes, pellicule Kodak Portra 400, grain fin, couleurs chaudes et lumineuses. Aucune personne, aucun texte, aucun logo.

### decor-swell

> Photographie en format paysage 3:2. Un ordinateur portable ouvert, sans marque, posé sur un ponton de bois blanchi par le sel, au bord de la Méditerranée. Autour, à distance de l'écran : une serviette rayée bleu et blanc, un bloc de wax, un peu de sable. Mer bleue légèrement floue à l'arrière-plan. L'écran est au format 16:9, occupe plus de la moitié de la largeur de l'image, est vu presque de face, et affiche un blanc uni, sans reflet ni ombre. Ses quatre coins sont visibles et rien ne passe devant. Soleil doré, ombres nettes, pellicule Kodak Portra 400, grain fin, couleurs chaudes et lumineuses. Aucune personne, aucun texte, aucun logo.

### decor-ctf

Joindre `sources-gemini/reference-ctf.jpg` (le hublot du thème CTFd), puis envoyer :

> Use the attached image as the visual reference: keep the same space station, the same materials, the same color palette and the same lighting. Create a new photorealistic scene set inside that same station.
>
> Landscape format, 3:2 aspect ratio. An open, unbranded dark grey laptop sits on a worn gunmetal workbench in the station's communications module. The camera is at screen height and faces the laptop straight on, so the screen is a perfect rectangle with no tilt and no perspective distortion. The laptop is centered and its screen fills about half of the image width.
>
> Behind the laptop, a wide rectangular porthole with rounded corners, a thick ribbed metal frame and visible bolts. Through the glass: the curved horizon of the Earth at night, warm golden city lights over Europe, a thin blue atmosphere and an orange sunrise glowing at the edge of the planet. In the upper right corner of the porthole, part of a large rotating ring station with solar panels and tiny red beacon lights.
>
> Around the laptop, kept away from the screen: a coiled black cable, a matte black communications headset, and a small metal control panel with a few amber indicator lights. Near-black riveted metal walls on both sides, slightly out of focus.
>
> Lighting: dark, cinematic and realistic. Cool blue-grey light from the porthole, small amber and red accents, a soft orange rim light from the sunrise along the edges of the laptop. The laptop, the keyboard and the workbench must stay clearly visible, with readable shadows. Palette: near-black navy, gunmetal grey, burnt orange, touches of cold blue. Fine film grain, sharp focus on the laptop, premium product photography.
>
> The laptop screen is 16:9, completely blank, flat, uniform pure white, with no reflection, no gradient and no glow spilling onto the scene. All four corners of the screen are fully visible and nothing overlaps it.
>
> No people, no astronauts, no text, no letters, no logos, no interface, no holograms, no neon, no watermark.

### decor-dominion

> Photographie en format paysage 3:2. Un ordinateur portable ouvert, sans marque, posé sur la table en bois d'une terrasse de café méditerranéenne, à l'ombre d'une treille. Autour, à distance de l'écran : une tasse en céramique ocre, quelques pièces de monnaie anciennes sans inscription lisible, une petite boussole en laiton. Mur ocre légèrement flou à l'arrière-plan. L'écran est au format 3:2, occupe plus de la moitié de la largeur de l'image, est vu presque de face, et affiche un blanc uni, sans reflet ni ombre. Ses quatre coins sont visibles et rien ne passe devant. Soleil doré filtré par les feuilles, pellicule Kodak Portra 400, grain fin, couleurs chaudes et lumineuses. Aucune personne, aucune carte à jouer, aucun texte, aucun logo.

## Si le résultat ne va pas

Demande une seule correction à la fois, dans la même conversation :

- Écran encombré : « Garde la même image, mais l'écran doit être entièrement blanc et dégagé, avec ses quatre coins visibles. »
- Écran trop petit ou de biais : « Garde la même scène, mais rapproche-toi et place l'écran presque de face. »
- Fond trop chargé : « Garde la même image, mais rends les deux tiers gauches unis et calmes. »
- Trop sombre ou trop fade : « Garde la même image, avec une lumière dorée plus vive et des couleurs plus chaudes. »
- Texte ou logo : « Garde la même image, mais retire tout texte et tout logo. »
