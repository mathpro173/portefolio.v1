//Recuperation du flux RSS pour la newsletter
// ZDNet RSS — Articles du jour
async function chargerArticles() {
  const API = "https://api.rss2json.com/v1/api.json?rss_url=https://www.zdnet.fr/feeds/rss/actualites/";
  const container = document.getElementById("articles-container");

  try {
    const reponse = await fetch(API);
    const data = await reponse.json();
    const article = data.items[0]; // Premier article uniquement

    document.getElementById("date").textContent = new Date(article.pubDate).toLocaleDateString("fr-FR");
    document.getElementById("titre").textContent = article.title;
    document.getElementById("resume").textContent = article.description.slice(0, 150) + "...";
    document.getElementById("lien").href = article.link;
    document.getElementById("lien").target = "_blank";

  } catch (erreur) {
    console.error("Erreur RSS :", erreur);
    document.getElementById("titre").textContent = "Articles indisponibles.";
  }
}

//Pour que le bouton renvoie a l'article 
function ouvrirLien() {
  const lien = document.getElementById("lien").href;
  window.open(lien, "_blank"); // Ouvre dans un nouvel onglet
}


chargerArticles();