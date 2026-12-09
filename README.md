# Portfolio.v1.0.5
Voici la première version de mon application web de portfolio

## Présentation
Voici le protfolio v1 avec la version de boostsrap 6.0.0 et jsdelivr.
- Boostsrap : sert pour ajouter les éléments et des thèmes pré-fabriquer et les intégrer directement a mon application. Il me permet aussi de faire la mise en page des éléments de la page pour qu'elle s'adapte à l'écran. 

- jsdelivr : il me sert a récupérer les icons pour le tableau de compétence en dessous. 

## Fonctionnement de l'application
### Accueil 
Le fonctionnement de la page d'accueil est relativement simple : 
- Le header : navbar importé de boostrap il y a 2 éléments indépendant l'un de l'autre, les menus ainsi que le logo et le bouton de connexion. Elle s'adapte a l'écran et quand elle devient trop petite, elle se réduit et permet l'utilisation du bouton "hamburger" qui fera un drawer par notre droite et pour le bouton de connexion ce sera a notre gauche. Ensuite le cadre d'acceuil possède 2 boutons l'un qui redirige a la page d'accueil de mes projets et l'autre qui pour l'instant redirige vers un mail. 

- La nouveaute : ce cadre possède des cartes d'un boostrap avec un flux RSS du site https://www.zdnet.fr/ qui permets la récupération de flux RSS et qui affiche le titre, la date du post, un rapide description et un bouton redirigeant vers l'article. Le seconds est le dernier projet/post que j'ai fais sur le site. 

- A propos : rapide description de moi et ce que j'ai pu faire avec une redirection vers le site du conseil départemental du cantal (www.cantal.fr).

- Mes Compétences : 6 cadres présentants mes compétences avec une animation au passage de la souris. Il pourra a l'avenir rediriger vers des pages présentant mes compétences avec ce que je sais et tout les articles au tour du sujet (exemple : html -> tous ce que je sais en HTML et ce que je dois renforcer et en dessous une catégorie projet avec mes projets et une autres catégorie Mémoire avec tous mes articles de mémoire que j'ai pu créer)

- Cadre de contact : Juste une icon avec un peu de text, renvera a ma page github avec la possibilité de choisir entre mon github pro et perso (projet lycée/projet perso) et ma page linkedin. 

- Footer : copyright ainsi que la version actuel du portfolio.

## Patch note
### Patch 1.0.5
#### Fait
+ Passage de la version de boostrap 5.5.3 à 6.0.0, modification de la navbar avec ajout des drawer, changement des styles de bouton du cadre d'accueil. 
+ Commencement de l'ajout de l'API de connexion a développer plus tard. 
+ Ajout des patch de version et du suivi de projet dans le README sur le github. 
+ Correction des fautes au maximum.

#### A fait prochainement
-> Création de ma page de documents et des différentes catégorie. 
-> Création de la recherche dans ces documents.
