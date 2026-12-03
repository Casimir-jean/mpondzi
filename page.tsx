import Image from "next/image";
import { ArrowRight, Check, MessageCircle, Package, ShoppingBag, Store, Bell, Smartphone, Sparkles, Truck, ChartNoAxesCombined, Menu } from "lucide-react";

const features = [
  { icon: Store, title: "Votre propre boutique", text: "Une vitrine à votre image, accessible avec un simple lien et facile à partager." },
  { icon: Package, title: "Vos produits bien présentés", text: "Ajoutez vos photos, prix, catégories, tailles, couleurs et disponibilités." },
  { icon: Bell, title: "Chaque commande vous alerte", text: "Retrouvez les commandes dans votre espace vendeur et recevez une alerte WhatsApp." },
  { icon: ChartNoAxesCombined, title: "Une activité mieux organisée", text: "Suivez vos commandes, vos produits et les informations essentielles de votre boutique." },
];

const steps = [
  ["01", "Présentez votre activité", "Répondez aux questions de l’assistant MPONZI : votre secteur, votre nom et votre identité."],
  ["02", "Ajoutez vos produits", "Renseignez vos photos, descriptions, prix, variantes et quantités disponibles."],
  ["03", "Personnalisez votre boutique", "Choisissez un style, vérifiez le résultat et ajustez les détails avant publication."],
  ["04", "Partagez et recevez vos commandes", "Diffusez votre lien sur WhatsApp, Instagram ou Facebook. Vos commandes vous sont signalées."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="MPONZI, accueil"><span className="brand-mark">M</span><span>MPONZI<span className="brand-dot">.</span></span></a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#solution">La solution</a><a href="#fonctionnalites">Fonctionnalités</a><a href="#comment">Comment ça marche</a>
        </nav>
        <a className="header-cta" href="#demarrer">Créer ma boutique <ArrowRight size={16}/></a>
        <button className="mobile-menu" aria-label="Ouvrir le menu"><Menu size={22}/></button>
      </header>

      <section className="hero" id="accueil">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> LE COMMERCE, À VOTRE FAÇON</div>
          <h1>Votre activité mérite <em>sa propre boutique.</em></h1>
          <p className="hero-lead">Créez votre boutique en ligne, présentez vos produits et recevez vos commandes simplement. Sans avoir besoin de savoir créer un site web.</p>
          <div className="hero-actions"><a className="button button-primary" href="#demarrer">Créer ma boutique <ArrowRight size={18}/></a><a className="text-link" href="#comment">Voir comment ça marche <span>↗</span></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>V</span><span>C</span><span>M</span></div><p><strong>Pour les vendeurs qui veulent avancer.</strong><br/>Une présence en ligne, simplement.</p></div>
        </div>
        <div className="hero-art" aria-label="Panier tressé, symbole de MPONZI">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-tag"><span className="tag-dot"/> FAIT POUR LE COMMERCE D’ICI</div>
          <Image src="/panier-mponzi.png" alt="Panier traditionnel tressé avec une anse en corde" width={760} height={776} priority className="basket-image" />
          <div className="art-caption"><span className="caption-icon"><ShoppingBag size={18}/></span><span><strong>Votre boutique.</strong><small>Votre savoir-faire. Votre clientèle.</small></span></div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span className="bottom-rule"/><span>DU SAVOIR-FAIRE À LA VENTE EN LIGNE</span></div>
      </section>

      <section className="intro section-wrap" id="solution">
        <div className="section-kicker">LA SOLUTION MPONZI</div>
        <div className="intro-grid"><h2>Vendez en ligne.<br/><em>Restez vous-même.</em></h2><div className="intro-text"><p>Vous avez des produits, un savoir-faire et des clients. MPONZI vous aide à leur offrir un espace clair pour découvrir votre offre et passer commande.</p><p>Votre boutique possède son propre lien. Vous le partagez où vos clients vous trouvent déjà.</p></div></div>
        <div className="value-strip"><div><strong>01</strong><span>Une boutique à votre image</span></div><div><strong>02</strong><span>Un catalogue organisé</span></div><div><strong>03</strong><span>Des commandes centralisées</span></div></div>
      </section>

      <section className="features-section" id="fonctionnalites">
        <div className="section-wrap"><div className="section-heading"><div><div className="section-kicker">LES OUTILS ESSENTIELS</div><h2>Tout commence avec<br/><em>une boutique bien pensée.</em></h2></div><p>Les fonctionnalités utiles pour présenter votre activité et gérer vos ventes au quotidien.</p></div>
          <div className="feature-grid">{features.map(({icon: Icon, title, text}, i) => <article className="feature-card" key={title}><div className="feature-top"><span className="feature-number">0{i+1}</span><span className="feature-icon"><Icon size={21}/></span></div><h3>{title}</h3><p>{text}</p><span className="card-arrow">↗</span></article>)}</div>
        </div>
      </section>

      <section className="how-section section-wrap" id="comment">
        <div className="section-kicker">UN PARCOURS SIMPLE</div><div className="section-heading how-heading"><h2>De votre idée<br/><em>à votre boutique.</em></h2><p>Un assistant vous accompagne étape par étape. Vous gardez la main sur votre contenu et sur votre boutique.</p></div>
        <div className="steps-grid">{steps.map(([num, title, text]) => <article className="step" key={num}><span className="step-number">{num}</span><div className="step-line"/><h3>{title}</h3><p>{text}</p></article>)}</div>
        <div className="assistant-note"><span className="assistant-icon"><Sparkles size={19}/></span><div><strong>Un assistant pour vous guider</strong><p>Décrivez votre activité et avancez à votre rythme. L’assistant vous aide à préparer votre mini-site, que vous pouvez ensuite vérifier et modifier.</p></div></div>
      </section>

      <section className="order-section">
        <div className="section-wrap order-grid"><div><div className="section-kicker light-kicker">SIMPLE ET TRANSPARENT</div><h2>Une commande arrive.<br/><em>Vous êtes averti.</em></h2><p>Chaque nouvelle commande apparaît dans votre tableau de bord. Une alerte est également envoyée sur WhatsApp pour vous aider à réagir rapidement.</p><ul className="check-list"><li><Check size={17}/> Commandes regroupées dans votre espace vendeur</li><li><Check size={17}/> Notification dans le tableau de bord</li><li><Check size={17}/> Alerte WhatsApp au vendeur</li></ul></div><div className="notification-card"><div className="notification-head"><span className="notification-logo">M</span><span><strong>MPONZI</strong><small>Nouvelle commande</small></span><span className="live-dot"/></div><div className="notification-body"><span className="order-label">COMMANDE REÇUE</span><h3>Votre boutique a une nouvelle commande.</h3><p>Un client vient de transmettre une demande. Consultez votre espace vendeur pour voir les détails et confirmer la disponibilité.</p><div className="notification-footer"><span><Bell size={15}/> Alerte vendeur</span><span>À l’instant</span></div></div></div></div>
      </section>

      <section className="payment-section section-wrap"><div className="payment-icon"><Truck size={24}/></div><div><div className="section-kicker">ADAPTÉ À VOTRE ORGANISATION</div><h2>Le client commande.<br/><em>Vous convenez du paiement.</em></h2><p>Au lancement, le paiement se règle directement avec le vendeur, sur place ou à la livraison selon les modalités de sa boutique. MPONZI facilite la prise de commande sans encaisser le paiement en ligne.</p></div><div className="payment-side"><span className="payment-label">AU LANCEMENT</span><strong>Paiement direct<br/>avec le vendeur</strong><span className="payment-note">Pas de paiement en ligne intégré pour le moment.</span></div></section>

      <section className="final-cta" id="demarrer"><div className="final-cta-inner"><div className="section-kicker light-kicker">VOTRE PROCHAINE ÉTAPE</div><h2>Votre activité a sa place<br/>sur le web.</h2><p>Préparez votre boutique MPONZI et donnez à vos clients un moyen simple de découvrir vos produits.</p><a href="mailto:contact@mponzi.com" className="button button-gold">Parlons de votre boutique <ArrowRight size={18}/></a><span className="cta-footnote">MPONZI — Achetez. Vendez. Développez.</span></div><div className="cta-decoration"><Image src="/panier-mponzi.png" alt="" width={440} height={450}/></div></section>

      <footer className="footer"><a className="brand footer-brand" href="#accueil"><span className="brand-mark">M</span><span>MPONZI<span className="brand-dot">.</span></span></a><span>Le commerce, à votre façon.</span><span>© {new Date().getFullYear()} MPONZI. Tous droits réservés.</span></footer>
    </main>
  );
}
