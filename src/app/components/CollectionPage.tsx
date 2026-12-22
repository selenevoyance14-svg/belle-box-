import { getCollectionGuides } from "@/lib/guide-links";
import { breadcrumbSchema } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "./Header";
import SiteFooter from "./SiteFooter";
import { EditorialBody } from "./EditorialContent";
import FilterableProductGrid from "./FilterableProductGrid";
import type { CatalogProduct } from "@/lib/catalog";
import type { Editorial } from "@/lib/editorial";

const advice: Record<string, string> = {
  "moins-de-20-euros": "Avec 4 € de livraison, visez un article à moins de 16 €. Vérifiez aussi si les piles, le cadre ou les accessoires nécessaires sont inclus.",
  "20-50-euros": "Pour un cadeau à deux, fixez votre participation avant de choisir. Deux parts de 20 € laissent 35 € pour le cadeau si vous réservez 5 € au port.",
  "50-100-euros": "Avant de remplacer un appareil, repérez ce que la personne veut améliorer. Une autonomie insuffisante et un manque de rangement appellent deux achats différents.",
  "plus-de-100-euros": "Pour une cagnotte, notez la référence exacte demandée et confiez le justificatif à une seule personne. Vérifiez le délai de retour à partir de la date de réception.",
  "fete-des-meres": "Reprenez une activité que vous aimiez faire ensemble. Pour une maman qui aime les fleurs, choisissez entre une sortie au jardin et un bouquet à construire à deux.",
  "fete-des-peres": "Pour compléter son matériel, demandez une photo de la référence déjà utilisée. Si vous ignorez ce qui lui manque, proposez une sortie autour de sa passion.",
  noel: "Le cadeau voyage-t-il après le réveillon ? Regardez les dimensions du paquet et le poids à transporter. Pour un jeu à ouvrir le soir même, comptez aussi les joueurs.",
  paques: "Pour une chasse aux œufs avec plusieurs âges, attribuez une couleur à chacun. Cachez des indices en papier et gardez les cadeaux au sec pour la fin.",
  "saint-valentin": "Partez d’un souvenir précis. Une photo du premier voyage peut accompagner une invitation à refaire la promenade, avec une date déjà réservée à deux.",
  anniversaire: "Pour une fête à plusieurs, désignez une personne qui vérifie les doublons. Si le cadeau sert pendant la soirée, prévoyez le temps de montage avant l’arrivée des invités.",
  naissance: "Demandez aux parents ce qui manque encore et ce qu’ils ont déjà en double. Un objet encombrant mérite leur accord avant la commande.",
  femme: "Repérez une envie exprimée récemment. Si elle souhaite reprendre la lecture, vérifiez si elle lit sur papier ou sur écran avant de choisir un livre ou une liseuse.",
  homme: "Demandez-lui ce qu’il emporte pour son loisir préféré. Un accessoire qui tient dans son sac peut lui servir davantage qu’un deuxième équipement complet.",
  enfant: "Commencez par l’âge indiqué sur la boîte. Vérifiez ensuite si le jeu demande un adulte disponible, une grande table ou un endroit pour conserver une construction.",
  ado: "Pour un jeu vidéo, demandez le modèle exact de la console et le format accepté. Pour sa chambre, mesurez la surface libre sur le bureau.",
  couple: "Cherchez une activité qui laisse une place à chacun. Si l’un aime construire et l’autre préfère jouer, choisissez ensemble entre un projet sur plusieurs jours et une soirée.",
  bebe: "Distinguez ce qui servira dès maintenant et ce qui attendra quelques mois. Vérifiez l’âge recommandé et les consignes d’entretien sur le modèle choisi.",
};

type RelatedLink = { href: string; label: string };
export default function CollectionPage({ title, description, products, editorial, related, recipient, occasion, budget, path }: {
  eyebrow: string; title: string; description: string; emoji: string; image?: string;
  products: CatalogProduct[]; editorial?: Editorial; related: RelatedLink[];
  recipient?: string; occasion?: string; budget?: string; path: string;
}) {
  const tip = advice[occasion ?? recipient ?? budget ?? ""];
  const guides = getCollectionGuides({ occasion, recipient, budget });
  const breadcrumbs = breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: title, path }]);
  const jsonLd = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: title, description: tip ?? description, url: `https://kado-box.fr${path}`, inLanguage: "fr-FR" },
      { "@type": "ItemList", name: title, numberOfItems: products.length,
        itemListElement: products.map((p, index) => ({ "@type": "ListItem", position: index + 1, name: p.title, url: p.affiliate_url })) },
    ],
  };
  return <>
    <Header />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]).replace(/</g, "\\u003c") }} />
      <section className="collection-hero collection-hero-compact"><div className="kb-container">
        <nav className="kb-breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span>/</span><span>{title}</span></nav>
        <h1>{title}</h1>
        <p className="collection-lead">{tip ?? description}</p>
        {editorial && <a href="#conseils" style={{ textDecoration: "underline" }}>Lire les conseils et les questions fréquentes</a>}
      </div></section>
      <section className="kb-section collection-products"><div className="kb-container">
        <FilterableProductGrid products={products} fixedRecipient={recipient} fixedOccasion={occasion} />
      </div></section>
      {editorial ? <section className="kb-editorial-section"><div className="kb-container kb-editorial-wrap"><div id="conseils" style={{ scrollMarginTop: "7rem" }}><EditorialBody editorial={editorial} /></div></div></section> : null}
      {guides.length > 0 && <section className="related-links"><div className="kb-container"><h2>Des guides pour vous aider à choisir</h2><div className="related-link-grid">{guides.map((guide) => <Link key={guide.slug} href={`/guide/${guide.slug}`}>{guide.title}<ArrowRight size={18} /></Link>)}</div></div></section>}
      <section className="related-links"><div className="kb-container"><h2>D’autres idées à explorer</h2><div className="related-link-grid">
        {related.map((item) => <Link key={item.href} href={item.href}>{item.label}<ArrowRight size={18} /></Link>)}
      </div></div></section>
    </main><SiteFooter />
  </>;
}
