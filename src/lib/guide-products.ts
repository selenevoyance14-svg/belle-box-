import { getGiftCatalog, type CatalogProduct } from "./catalog";
import type { Guide } from "./guides";

// Les guides historiques n'indiquent pas leurs références dans le texte source.
// Ne jamais compléter une sélection en prenant les premiers articles du catalogue.
const selections: Record<string, string[]> = {
  "idees-cadeaux-fete-des-meres-2026": ["B01N6CJ1QW", "B0CP32JG8B"],
  "idees-cadeaux-anniversaire-femme": ["B0DJ2K625B", "B08ZN3991F", "B0FPXL53FK"],
  "idees-cadeaux-noel-2026": ["B00NVDP3ZU", "B0BFCD5FLZ", "B0CP32JG8B", "B01N6CJ1QW"],
  "cadeau-saint-valentin-femme": ["B01N6CJ1QW"],
  "cadeau-anniversaire-homme": ["B0016MNAAI", "B012NOGGHQ", "B09G6M8JLK"],
  "cadeau-grand-mere": ["B0F3X8BSRF", "B0CP32JG8B"],
  "cadeau-grand-pere": ["B0DZ75RKZH", "B0F3X8BSRF"],
  "cadeau-ado-fille": ["B0D4M9GS1X", "B0BHTJLFVP", "B0CHPM33B1"],
  "cadeau-ado-garcon": ["B0CJK1YPMC", "B000UEZ36W", "B0DT9YPNK4"],
  "cadeau-enfant-3-6-ans": ["B07C8CDF7F", "B0CP417FBD", "B00NVDP3ZU", "B09YYT7M92"],
  "cadeau-enfant-7-10-ans": ["B0DRW2ZKGH", "B0DPYVJ1HB"],
  "cadeau-naissance": ["B083DC9J5M", "B09WRG5PFD"],
  "cadeau-couple": ["B084HD9FSQ", "B09CV3N4L5", "B0DJ2K625B"],
  "cadeau-anniversaire-mariage": ["B0F3X8BSRF"],
  "cadeau-cremaillere": ["B0CS379LQJ", "B01N6CJ1QW"],
  "cadeau-secret-santa": ["B0BHZ94WC9", "B07NS9QJFN"],
  "cadeau-noel-petit-budget": ["B084HD9FSQ", "B07C8CDF7F", "B01N6CJ1QW"],
  "cadeau-tech-utile": ["B0BHTJLFVP", "B08JTQ66K7", "B0DYF82545", "B07GS6ZB7T"],
  "cadeau-livre-par-profil": ["2290391174", "2253256838", "2266359177"],
  "cadeau-noel-femme": ["B01N6CJ1QW", "B0CP32JG8B", "B08ZN3991F"],
  "cadeau-noel-homme": ["B0DFGF6R1Y", "B0BHTJLFVP", "B0016MNAAI"],
  "cadeau-meilleure-amie": ["B0CHPM33B1", "B0F3X8BSRF"],
  "cadeau-anniversaire-femme-40-ans": ["B0F3X8BSRF", "B0FPXL53FK"],
  "cadeau-anniversaire-homme-50-ans": ["B0CP32JG8B", "B0016MNAAI"],
  "cadeau-collegue-depart": ["B0F3X8BSRF", "B0DFGF6R1Y"],
  "cadeau-femme-qui-a-tout": ["B08ZN3991F"],
  "cadeau-homme-qui-a-tout": ["B09G6M8JLK", "B0DFGF6R1Y"],
  "cadeau-ado-fille-15-ans": ["B0BHTJLFVP", "B0D4M9GS1X"],
  "cadeau-fiancailles": ["B0F3X8BSRF", "B09CV3N4L5"],
};

export function getProductsForGuide(guide: Guide): CatalogProduct[] {
  const ids = guide.productAsins ?? selections[guide.slug] ?? [];
  if (!ids.length) return [];
  const catalog = new Map(getGiftCatalog().map(p => [p.asin, p]));
  const limit = guide.slug === "cadeau-noel-petit-budget" ? 20
    : guide.slug === "cadeau-secret-santa" ? 25 : undefined;
  return ids.flatMap(id => {
    const p = catalog.get(id);
    if (!p || (guide.recipientSlug && !p.recipients.includes(guide.recipientSlug))
      || (guide.occasionSlug && !p.occasions.includes(guide.occasionSlug))
      || (limit && !(p.price > 0 && p.price < limit))) return [];
    return [p];
  });
}
