# Secret Domaine Journey

Crée un site web premium, bilingue français/anglais, entièrement responsive, destiné à présenter et, à terme, permettre la réservation directe d’une villa de luxe appelée « Secret Domaine ».

1. Périmètre de cette première version

Cette première version doit se concentrer exclusivement sur :

Le design premium du site

L’identité visuelle

L’architecture des pages

La navigation

L’expérience utilisateur

Le responsive mobile, tablette et desktop

Les composants réutilisables

Les contenus en français et en anglais

Les formulaires côté interface

Le calendrier visuel

Le tunnel de réservation côté interface

Les écrans de paiement simulés

Les différents états d’interface

La préparation du code pour les futures intégrations

Ne développe pas encore la logique métier complexe.

Ne connecte aucun service externe réel à ce stade :

Aucun paiement Stripe réel

Aucun paiement PayPal réel

Aucune connexion à Airbnb

Aucune connexion à Booking.com

Aucune connexion à Vrbo

Aucun channel manager

Aucun moteur de réservation réel

Aucune base de données

Aucun système d’authentification

Aucun webhook

Aucun envoi d’e-mail

Aucune API externe

Aucune synchronisation réelle des calendriers

Toute l’interface doit néanmoins être conçue pour que ces fonctionnalités puissent être intégrées ultérieurement par un développeur, sans devoir reconstruire le design.

La priorité absolue est la qualité visuelle, l’expérience utilisateur et la propreté de l’architecture front-end.

2. Présentation de Secret Domaine

Nom principal de la marque :

Secret Domaine

Alternative possible dans certains textes :

Le Domaine Secret

Localisation :

Secteur de Laghet, à proximité de Nice et Monaco, dans le sud de la France.

Ne jamais afficher ou inventer l’adresse exacte. Le lieu doit conserver une dimension confidentielle.

Type de propriété :

Domaine privé / villa de luxe avec dépendances.

Caractéristiques connues

180 m² habitables

Domaine naturel et arboré de 1 800 m²

Terrasse extérieure de 160 m²

Piscine privée

Cuisine d’été entièrement équipée

Ensoleillement du lever au coucher du soleil

Maison principale avec 2 chambres élégantes

Bureau aménageable en espace nuit pour 1 personne

Studio indépendant entièrement équipé

Chambre indépendante avec salle d’eau ou salle de bains extérieure privative

Garage fermé

Buanderie complète intégrée au garage

Stationnement privé et sécurisé pour 5 véhicules

Distances

Commerces et supermarché : 5 minutes

Place Masséna et centre de Nice : 20 à 25 minutes

Monaco : 20 à 25 minutes

Aéroport international de Nice : 30 minutes

Préciser que les temps de trajet sont indicatifs et peuvent varier selon la circulation.

3. Positionnement

Le site doit transmettre les notions suivantes :

Luxe méditerranéen discret

Domaine confidentiel

Intimité

Nature

Sérénité

Lumière

Art de vivre dans le sud de la France

Bien-être

Élégance sans ostentation

Services personnalisés

Proximité de Nice et Monaco

Le site ne doit pas ressembler :

À une plateforme de location de masse

À un site hôtelier générique

À un site immobilier

À un site de luxe ostentatoire

À un template touristique impersonnel

L’univers recherché est celui du « Mediterranean quiet luxury » : chaleureux, organique, lumineux, raffiné et contemporain.

4. Direction artistique

Utiliser beaucoup d’espace, de grandes photographies immersives, des compositions éditoriales élégantes, des bordures fines et des animations très légères.

Le design doit évoquer :

La pierre naturelle

La végétation méditerranéenne

Les ombres des feuillages

Les matières brutes

La terre cuite

La lumière du Sud

Le calme

Le caractère exclusif du lieu

Éviter :

Les effets dorés excessifs

Les couleurs criardes

Les dégradés artificiels

Les ombres trop fortes

Les animations envahissantes

Les effets visuels gadgets

Les cartes trop arrondies

Les boutons excessivement arrondis

Les interfaces froides

Les mises en page surchargées

5. Palette de couleurs exacte

Utiliser les couleurs suivantes :

Fond principal : #F8F6F0

Texte principal : #2C3531

Couleur d’accentuation terracotta : #C87D55

Couleur secondaire vert olive : #6B7A63

Bordures et séparateurs beige pierre : #E0D8C8

Règles d’utilisation

Utiliser #F8F6F0 comme fond général

Utiliser #2C3531 pour les textes principaux

Utiliser #C87D55 pour les principaux appels à l’action et certains titres

Utiliser #6B7A63 pour les sections liées à la nature, au bien-être et à la sérénité

Utiliser #E0D8C8 pour les séparateurs, les bordures et certains fonds de cartes

Utiliser #F8F6F0 pour les textes placés sur les fonds vert olive ou anthracite

Maintenir un contraste suffisant pour l’accessibilité

Centraliser toutes les couleurs dans les variables du thème Tailwind ou dans des variables CSS.

6. Typographies

Utiliser :

Cormorant Garamond pour les titres

Montserrat pour les paragraphes, formulaires, menus et boutons

Utiliser Playfair Display uniquement comme alternative si Cormorant Garamond n’est pas disponible.

Les titres doivent avoir un rendu éditorial, élégant et haut de gamme.

Les textes courants doivent rester simples, lisibles et confortables sur mobile.

7. Architecture générale

Créer un véritable site multipage avec les pages publiques suivantes :

Accueil

Le Domaine

Hébergements

Expériences & Conciergerie

Galerie

Localisation

Réserver

Contact

Mentions légales

Politique de confidentialité

Conditions générales de location

Préparer également les maquettes des pages privées du futur back-office :

Tableau de bord

Calendrier

Réservations

Fiche d’une réservation

Tarifs

Services

Canaux de réservation

Paiements

Paramètres

Le back-office ne doit pas être visible dans la navigation publique.

8. Navigation

Créer un header élégant et léger.

Sur la page d’accueil, le header peut être transparent au-dessus du hero. Lors du défilement, il doit prendre un fond sable légèrement opaque avec un effet de flou très subtil.

Inclure :

Logo typographique « Secret Domaine »

Accueil

Le Domaine

Hébergements

Expériences

Galerie

Localisation

Contact

Sélecteur FR / EN

Bouton « Réserver »

Le bouton « Réserver » doit utiliser la couleur terracotta.

Sur mobile, créer un menu plein écran ou latéral raffiné, simple à fermer et accessible au clavier.

Ajouter un bouton de réservation fixe ou facilement accessible sur mobile.

9. Langues

Le site doit être entièrement disponible en :

Français

Anglais

Le français est la langue par défaut.

Créer des fichiers de traduction séparés et structurés.

Ne pas écrire les traductions directement dans les composants.

Le sélecteur de langue doit conserver la page actuellement consultée.

10. Page d’accueil

Hero immersif

Créer un hero pleine hauteur utilisant une grande photographie de la villa, de la piscine, de la terrasse ou du domaine au coucher du soleil.

Si les photographies définitives ne sont pas encore disponibles, utiliser des placeholders premium clairement remplaçables.

Ne jamais utiliser une photographie d’une autre propriété en laissant croire qu’il s’agit réellement de Secret Domaine.

Ajouter un léger voile sombre uniquement pour garantir la lisibilité.

Texte français du hero

Surtitre :

« Aux portes de Nice et Monaco »

Titre :

« Un domaine secret, baigné de lumière »

Introduction :

« Une villa privée au cœur de 1 800 m² de nature, pensée pour vivre la Méditerranée en toute intimité. »

Boutons :

« Découvrir le domaine »

« Vérifier les disponibilités »

Texte anglais du hero

Surtitre :

« Between Nice and Monaco »

Titre :

« A private estate, bathed in sunlight »

Introduction :

« A secluded villa surrounded by 1,800 sqm of nature, designed for experiencing the Mediterranean in complete privacy. »

Boutons :

« Discover the estate »

« Check availability »

Barre de réservation rapide

Placer sous le hero une barre de réservation élégante comprenant :

Date d’arrivée

Date de départ

Nombre de voyageurs

Bouton « Vérifier les disponibilités »

Cette barre doit rediriger vers la page « Réserver » en conservant visuellement les informations sélectionnées.

Utiliser uniquement des données simulées.

Ne pas inventer la capacité maximale du domaine.

Introduction éditoriale

Titre :

« La Méditerranée, loin des regards »

Texte :

« Niché dans le secteur préservé de Laghet, Secret Domaine offre un équilibre rare entre tranquillité absolue et proximité avec Nice et Monaco. Un lieu confidentiel où la nature, la lumière et l’art de recevoir se rencontrent. »

Créer une composition associant :

Un texte éditorial

Une grande photographie

Un détail architectural ou végétal

Une ligne ou un élément graphique organique très subtil

Chiffres clés

Présenter élégamment :

1 800 m² de domaine arboré

180 m² habitables

160 m² de terrasses

Piscine privée

5 places de stationnement

Nice et Monaco à 20–25 minutes

Section art de vivre extérieur

Titre :

« Du lever au coucher du soleil »

Texte :

« Grâce à son exposition privilégiée, le domaine profite d’une lumière généreuse tout au long de la journée. La piscine privée, la terrasse de 160 m² et la cuisine d’été composent un cadre pensé pour les longues journées au soleil et les soirées en plein air. »

Créer une composition avec une grande photographie et deux images de détail.

Aperçu des hébergements

Créer trois cartes éditoriales :

Maison principale

Studio indépendant

Chambre indépendante

Chaque carte doit comporter :

Une photographie

Un titre

Une courte description

Un bouton « Découvrir »

Bloc Wellness & Mindful Living

Créer une rupture visuelle avec un fond #6B7A63 et un texte #F8F6F0.

Titre :

« Wellness & Mindful Living »

Texte :

« Ici, les journées suivent un autre rythme. Nage matinale, séance de yoga sur la terrasse, déjeuner en plein air ou moment de calme au cœur du jardin : Secret Domaine invite à ralentir et à se reconnecter à l’essentiel. »

Évoquer visuellement :

Le yoga

La respiration

Le calme

La piscine

La nature

La lumière matinale

Ne pas annoncer de cours de yoga, de spa, de soins ou d’autres prestations qui ne sont pas confirmés.

Section conciergerie

Titre :

« Chaque séjour, orchestré pour vous »

Présenter :

Ménage quotidien

Chauffeur privé

Chef à domicile

Réservations de restaurants

Réservations de yachts

Réservations d’événements et de clubs

Conciergerie dédiée

Ajouter la mention :

« Services sur demande, selon disponibilité et susceptibles d’entraîner des frais supplémentaires. »

Localisation

Présenter les principales destinations :

Laghet

Nice

Monaco

Aéroport de Nice

Utiliser une carte graphique ou une carte simulée centrée sur la zone générale.

Ne pas révéler l’adresse exacte.

Afficher :

« La localisation exacte est communiquée après confirmation de la réservation. »

Témoignages

Préparer visuellement une section pour les futurs avis clients.

Ne pas inventer de faux témoignages.

Si des avis de démonstration sont nécessaires à la maquette, les identifier clairement dans les données comme placeholders et masquer facilement toute la section avant la publication.

CTA final

Titre :

« Votre parenthèse méditerranéenne commence ici »

Boutons :

« Vérifier les disponibilités »

« Contacter la conciergerie »

11. Page Le Domaine

Créer une page immersive racontant l’expérience du lieu.

Mettre en avant :

Le domaine arboré

L’intimité

Le calme

La lumière naturelle

L’ensoleillement permanent

La piscine privée

La terrasse de 160 m²

La cuisine d’été

Les espaces intérieurs et extérieurs

La proximité de Nice et Monaco

Alterner :

Grandes images pleine largeur

Compositions éditoriales

Textes courts

Détails architecturaux

Chiffres clés

Citations ou accroches visuelles

Ajouter une section « Les essentiels » avec des pictogrammes fins :

Piscine privée

Cuisine d’été

Terrasse de 160 m²

Domaine de 1 800 m²

180 m² habitables

Garage fermé

Buanderie

Parking pour 5 véhicules

Ensoleillement toute la journée

12. Page Hébergements

Présenter séparément les trois espaces.

Maison principale

2 chambres élégantes

Espaces de vie raffinés

Bureau aménageable en espace nuit pour 1 personne

Studio indépendant

Entièrement équipé

Indépendant de la maison principale

Adapté aux invités souhaitant davantage d’autonomie

Chambre indépendante

Espace privatif séparé

Salle d’eau ou salle de bains extérieure dédiée

Créer pour chaque hébergement :

Un hero ou une grande image

Une galerie

Une description

Une liste des informations connues

Un emplacement pour les futurs équipements

Un bouton vers la réservation

Ne pas inventer :

Le nombre exact de lits

Les dimensions des lits

Le nombre total de salles de bains

La capacité maximale

Des équipements non mentionnés

Une climatisation

Une vue mer

Une accessibilité PMR

Des règles concernant les animaux

Des services non confirmés

Utiliser des placeholders clairement identifiés pour les informations manquantes.

13. Page Expériences & Conciergerie

Créer une page éditoriale premium consacrée aux services sur mesure.

Texte d’introduction :

« Avant votre arrivée et tout au long de votre séjour, notre conciergerie vous accompagne pour créer une expérience fluide, personnelle et parfaitement adaptée à vos envies. »

Présenter :

Ménage quotidien

Chauffeur privé

Chef privé à domicile

Réservations de restaurants

Réservations de yachts

Réservations d’événements

Réservations de clubs

Demandes personnalisées

Pour chaque service, ajouter :

Une image

Une courte description

Un bouton « Faire une demande »

Préciser :

« Services proposés sur demande, selon disponibilité. Tarification communiquée séparément. »

14. Galerie

Créer une galerie immersive avec les filtres suivants :

Tous

Extérieurs

Piscine

Maison principale

Studio

Chambre indépendante

Art de vivre

Prévoir :

Une grille masonry élégante

Une lightbox

Une navigation au clavier

Une navigation tactile sur mobile

Des textes alternatifs

Un chargement optimisé

Des transitions très légères

Les images doivent être faciles à remplacer depuis un fichier de configuration ou un tableau de données.

15. Page Localisation

Présenter la zone générale sans révéler l’adresse exacte.

Créer des cartes ou blocs de destination :

Commerces et supermarché — 5 min

Nice, Place Masséna — 20 à 25 min

Monaco — 20 à 25 min

Aéroport international de Nice — 30 min

Ajouter le texte :

« Secret Domaine bénéficie d’un emplacement privilégié permettant de rejoindre rapidement Nice et Monaco tout en profitant du calme et de l’intimité du secteur de Laghet. »

Ajouter une carte stylisée utilisant une localisation approximative.

Ne pas utiliser un marqueur correspondant à l’adresse exacte.

16. Page Réserver

Créer l’interface complète du futur tunnel de réservation.

À ce stade, le parcours fonctionne uniquement avec des données locales simulées. Aucun paiement et aucune réservation réels ne doivent être effectués.

Étapes du parcours

Sélection des dates

Sélection du nombre de voyageurs

Affichage du nombre de nuits

Vérification simulée de la disponibilité

Récapitulatif tarifaire

Sélection des services supplémentaires

Coordonnées du voyageur

Acceptation des conditions

Choix entre Stripe et PayPal

État de paiement simulé

Confirmation simulée

Créer un indicateur d’étapes clair et élégant.

Calendrier public

Créer un calendrier responsive indiquant visuellement :

Dates disponibles

Dates indisponibles

Dates sélectionnées

Période survolée

Dates provisoirement bloquées

Durée minimale de séjour simulée

États de chargement

États d’erreur

Ne jamais afficher publiquement :

Le nom des voyageurs

La plateforme de réservation

Le prix payé par un autre voyageur

Les numéros de réservation

Des données personnelles

Le calendrier doit fonctionner avec des données locales simulées provenant d’un fichier séparé.

Récapitulatif tarifaire

Préparer l’interface pour afficher :

Date d’arrivée

Date de départ

Nombre de nuits

Nombre de voyageurs

Tarif par nuit

Variation éventuelle selon les nuits

Sous-total de l’hébergement

Frais de ménage

Services supplémentaires

Taxes

Dépôt de garantie éventuel

Remise éventuelle

Montant à payer

Solde éventuel

Total du séjour

Les montants utilisés dans cette première version sont uniquement des données de démonstration.

Ils doivent être centralisés dans un fichier dédié et facilement remplaçables.

Services optionnels

Prévoir visuellement :

Ménage quotidien

Chauffeur privé

Chef à domicile

Conciergerie personnalisée

Formulaire voyageur

Prévoir les champs suivants :

Prénom

Nom

Adresse e-mail

Téléphone avec indicatif international

Pays

Nombre d’adultes

Nombre d’enfants

Message ou demande particulière

Services souhaités

Acceptation des conditions générales

Acceptation de la politique d’annulation

Consentement à la politique de confidentialité

Créer les validations visuelles et les messages d’erreur, sans connexion à un serveur.

Choix du paiement

Créer deux options visuelles :

« Payer par carte » avec Stripe

« Payer avec PayPal »

Utiliser des boutons sobres et rassurants.

Ne pas intégrer les SDK Stripe ou PayPal dans cette première version.

Ne pas utiliser de vraies clés.

Ne pas créer de véritable session de paiement.

Lorsque l’utilisateur clique sur un moyen de paiement, afficher un état simulé permettant de visualiser :

Paiement en cours

Paiement réussi

Paiement refusé

Paiement annulé

Session expirée

Afficher discrètement dans l’environnement de démonstration :

« Interface de démonstration — aucun paiement réel ne sera effectué. »

Confirmation simulée

Créer une page de confirmation contenant :

Numéro de réservation fictif

Dates

Nombre de nuits

Nombre de voyageurs

Détail du prix

Moyen de paiement sélectionné

Montant simulé

Coordonnées du voyageur

Prochaines étapes

Identifier clairement cette confirmation comme une démonstration.

17. Calendrier et futures synchronisations

Le futur site devra synchroniser les disponibilités entre :

Le site officiel

Airbnb

Booking.com

Vrbo si nécessaire

Le calendrier interne du gestionnaire

Cependant, cette première version doit uniquement préparer l’interface et l’architecture front-end.

Ne créer aucune synchronisation réelle.

Créer une couche de services simulés facilement remplaçable ultérieurement.

Prévoir dans l’architecture les notions suivantes :

Disponibilité

Réservation

Blocage temporaire

Blocage manuel

Canal externe

Dernière synchronisation

Statut de connexion

Erreur de synchronisation

Utiliser le fuseau horaire Europe/Paris.

18. Back-office sous forme de maquette

Créer uniquement les écrans front-end du futur espace d’administration.

Aucune authentification et aucune sauvegarde réelle ne sont nécessaires à ce stade.

Tableau de bord

Afficher avec des données simulées :

Réservations à venir

Taux d’occupation

Revenus simulés

Paiements en attente

Dernières demandes

Alertes de synchronisation

Identifier clairement les données comme étant fictives dans le code.

Calendrier global

Créer une vue mensuelle et hebdomadaire permettant de visualiser :

Réservations directes

Réservations Airbnb simulées

Réservations Booking.com simulées

Réservations Vrbo simulées

Blocages manuels

Périodes provisoirement bloquées

Utiliser des couleurs distinctes dans le back-office pour identifier les canaux.

Ces informations ne doivent jamais apparaître dans le calendrier public.

Liste des réservations

Prévoir :

Recherche

Filtres

Statuts

Origine

Dates

Voyageur fictif

Montant simulé

Moyen de paiement

Bouton de consultation

Fiche réservation

Préparer les sections :

Informations du voyageur

Dates

Hébergement

Services

Détail tarifaire

Paiement

Historique

Source de la réservation

Notes internes

Gestion des tarifs

Créer les interfaces pour :

Tarif par nuit

Tarifs saisonniers

Durée minimale de séjour

Frais de ménage

Taxes

Dépôt de garantie

Remises

Codes promotionnels

Canaux de réservation

Créer des cartes de configuration pour :

Site officiel

Airbnb

Booking.com

Vrbo

Channel manager

Prévoir les statuts visuels :

Non configuré

Configuration en cours

Connecté

Erreur

Dernière synchronisation réussie

Ne connecter aucun canal.

Paiements

Créer une interface permettant de présenter ultérieurement :

Paiements Stripe

Paiements PayPal

Paiements réussis

Paiements en attente

Paiements échoués

Remboursements

Toutes les transactions affichées doivent être simulées.

19. Page Contact

Créer un formulaire comprenant :

Nom

E-mail

Téléphone

Objet

Message

Langue préférée

Consentement RGPD

Préparer également :

Un bouton d’appel

Un bouton d’envoi d’e-mail

Un bouton WhatsApp

Masquer automatiquement les boutons dont les coordonnées ne sont pas renseignées dans la configuration.

Ne pas inventer :

Une adresse e-mail

Un numéro de téléphone

Une adresse postale

Des horaires d’ouverture

Des comptes de réseaux sociaux

Le formulaire doit uniquement simuler un envoi réussi.

20. Footer

Inclure :

Logo Secret Domaine

Courte présentation

Navigation principale

Lien vers la réservation

Lien vers le contact

Sélecteur FR / EN

Mentions légales

Politique de confidentialité

Conditions générales

Gestion des cookies

Réseaux sociaux uniquement s’ils sont renseignés

Ajouter un copyright dynamique.

Ne pas afficher les logos Airbnb, Booking.com, Vrbo, Stripe ou PayPal comme des partenaires officiels tant que les intégrations ne sont pas actives.

Les logos Stripe et PayPal peuvent uniquement apparaître dans la maquette de l’étape de paiement afin de représenter les futurs moyens de paiement.

21. Pages légales

Créer les pages suivantes avec une mise en page sobre et lisible :

Mentions légales

Politique de confidentialité

Conditions générales de location

Utiliser des placeholders explicites pour :

Identité de l’exploitant

Forme juridique

Adresse

Numéro d’immatriculation

Responsable de publication

Hébergeur

Coordonnées de contact

Conditions de réservation

Conditions d’annulation

Conditions de remboursement

Dépôt de garantie

Règlement intérieur

Ne jamais inventer ces informations.

Prévoir également l’interface d’un bandeau de consentement aux cookies avec :

Tout accepter

Tout refuser

Personnaliser

Ce bandeau est uniquement visuel pour cette première version.

22. Contenus SEO

Titre SEO français

« Secret Domaine — Villa de prestige avec piscine près de Nice et Monaco »

Meta description française

« Découvrez Secret Domaine, une villa privée avec piscine, terrasse de 160 m², dépendances et conciergerie sur mesure, à proximité de Nice et Monaco. »

Titre SEO anglais

« Secret Domaine — Luxury Villa with Private Pool near Nice and Monaco »

Meta description anglaise

« Discover Secret Domaine, a private luxury villa with a pool, 160 sqm terrace, independent guest quarters and bespoke concierge services near Nice and Monaco. »

Expressions à intégrer naturellement

Secret Domaine Laghet

Location villa piscine proche Nice Monaco

Villa de luxe Laghet

Villa avec chef privé Nice

Villa avec chauffeur et conciergerie

Luxury villa rental near Nice

Private villa near Monaco

Villa near Nice Airport

Luxury villa with private pool French Riviera

Ne pas faire de répétition artificielle ni de bourrage de mots-clés.

23. Préparation SEO technique

Préparer :

Une balise title propre à chaque page

Une meta description propre à chaque page

Un seul H1 par page

Une hiérarchie H2 et H3 cohérente

Des URLs lisibles

Des routes françaises et anglaises

Des balises canonical

Les métadonnées Open Graph

Les Twitter Cards

Les emplacements pour les données structurées

Un sitemap

Un robots.txt

Des textes alternatifs

Le chargement différé des images

Des composants d’images optimisés

24. Architecture technique

Utiliser :

React

TypeScript

Tailwind CSS

Des composants modulaires

Des composants accessibles

Des routes distinctes

Une configuration centralisée

Des fichiers de traduction séparés

Des données simulées séparées des composants

Des types TypeScript partagés

Une architecture facile à reprendre avec Codex

Ne pas installer Supabase pour cette première version.

Ne pas ajouter de backend.

Ne pas créer de fausses API.

Ne pas ajouter de dépendances inutiles.

Organisation suggérée

Organiser le projet avec des dossiers clairs pour :

components

pages

layouts

features

services

types

config

locales

data

hooks

assets

Prévoir des fonctionnalités ou modules séparés pour :

Site public

Galerie

Calendrier

Réservation

Paiement simulé

Conciergerie

Contact

Administration

25. Types TypeScript à préparer

Créer des interfaces ou types pour :

Property

Accommodation

Amenity

GalleryImage

Availability

AvailabilityStatus

NightlyRate

SeasonalRate

Booking

BookingGuest

BookingStatus

BookingHold

Payment

PaymentProvider

PaymentStatus

AdditionalService

ExternalChannel

SynchronizationStatus

ContactRequest

Les composants doivent consommer ces types afin de faciliter l’ajout ultérieur de la base de données.

26. Services simulés

Créer une couche de services locale avec des fonctions clairement remplaçables, par exemple :

getProperty()

getGalleryImages()

getAvailability()

calculateBookingPrice()

createBookingHold()

releaseBookingHold()

createBooking()

getBookings()

getBookingById()

createPaymentSession()

getPaymentStatus()

syncExternalCalendars()

sendBookingConfirmation()

sendContactRequest()

Ces fonctions doivent uniquement retourner des promesses avec des données simulées locales.

Ajouter de courts commentaires indiquant où les futures intégrations seront connectées.

Ne jamais intégrer de faux secrets ou de fausses clés API.

27. Données simulées

Centraliser toutes les données de démonstration dans des fichiers dédiés, par exemple :

siteConfig

mockProperty

mockAccommodations

mockGallery

mockAvailability

mockRates

mockBookings

mockPayments

mockServices

mockChannels

Ne pas disperser les données fictives dans les composants.

Prévoir une variable globale du type :

isDemoMode: true

Afficher les mentions liées au mode de démonstration uniquement sur les interfaces de réservation, de paiement et d’administration, pas sur l’ensemble du site public.

28. Informations manquantes

Centraliser les éléments suivants comme valeurs à compléter ultérieurement :

Capacité maximale

Nombre exact de lits

Dimensions des lits

Nombre total de salles de bains

Liste détaillée des équipements

Tarifs par nuit

Tarifs saisonniers

Durée minimale du séjour

Frais de ménage

Taxe de séjour

Dépôt de garantie

Conditions d’annulation

Conditions de remboursement

Montant ou taux de l’acompte

Délai de paiement du solde

Heures d’arrivée

Heures de départ

Adresse exacte

Adresse e-mail

Numéro de téléphone

Numéro WhatsApp

Liens vers les réseaux sociaux

Identité juridique de l’exploitant

Channel manager

Comptes Stripe et PayPal

Ne jamais afficher les noms techniques des placeholders aux visiteurs.

Masquer les blocs qui ne peuvent pas être correctement renseignés.

29. Expérience utilisateur et accessibilité

Le site doit être :

Mobile-first

Rapide

Accessible au clavier

Compatible avec les lecteurs d’écran

Conforme aux contrastes WCAG

Facile à comprendre pour une clientèle internationale

Visuellement luxueux sans sacrifier la lisibilité

Prévoir :

États hover

États focus visibles

Messages d’erreur clairs

États vides

Squelettes de chargement

États de succès

États d’indisponibilité

Pages 404

Gestion visuelle des erreurs

Calendriers utilisables au clavier et sur mobile

Respecter prefers-reduced-motion.

30. Animations

Utiliser uniquement des animations très subtiles :

Apparition progressive des sections

Léger déplacement des images

Transitions douces entre les pages

Hover discret sur les boutons et les cartes

Ouverture fluide de la galerie

Transition légère du header au défilement

Les animations ne doivent jamais ralentir la navigation.

Éviter les effets de parallaxe excessifs.

31. Style des composants

Boutons

Forme sobre

Coins légèrement arrondis

Hauteur confortable

Texte clair

États hover et focus accessibles

Bouton principal terracotta

Bouton secondaire transparent avec bordure anthracite

Cartes

Fond sable ou blanc cassé

Bordure fine #E0D8C8

Très peu d’ombre

Grands visuels

Espacements généreux

Coins modérément arrondis

Icônes

Fines

Homogènes

Discrètes

Sans emojis

Cohérentes avec l’univers premium

32. Résultat attendu

Livrer une première version front-end complète et visuellement aboutie comprenant :

Toutes les pages publiques

Le design system

Le header et le footer

La navigation responsive

Les versions française et anglaise

Le calendrier visuel

Le tunnel de réservation simulé

Le choix visuel entre Stripe et PayPal

Les formulaires

Les écrans du futur back-office

Les différents états d’interface

Une excellente expérience mobile

Des composants réutilisables

Une configuration centralisée

Des données simulées clairement séparées

Un code propre et facilement reprenable avec Codex

Commence par :

Créer le design system

Mettre en place l’architecture du projet

Construire le header et le footer

Réaliser intégralement la page d’accueil

Créer les autres pages publiques

Construire le tunnel de réservation simulé

Créer les maquettes du back-office

Vérifier le responsive sur mobile, tablette et desktop

Vérifier la cohérence des contenus français et anglais

Ne consacre pas de temps à la logique serveur, aux paiements réels, à la base de données ou aux synchronisations réelles.

Ces fonctionnalités seront développées séparément avec Codex dans une seconde phase.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a0cf2c08-1ee4-4d6d-bbb6-94ed38c1f2c2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
#   s e c r e t - d o m a i n e  
 #   s e c r e t - d o m a i n e  
 