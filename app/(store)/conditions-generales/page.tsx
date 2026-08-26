export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Conditions générales de vente</h1>
      <p className="text-text-muted text-sm mb-10">Dernière mise à jour : 26 mars 2026</p>

      <div className="space-y-8 text-text-secondary text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 1 — Objet</h2>
          <p>Les présentes conditions générales de vente (CGV) régissent les relations contractuelles entre LuxeStore et tout client effectuant un achat sur la plateforme luxestore.com. Toute commande implique l'acceptation sans réserve des présentes CGV.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 2 — Produits</h2>
          <p>Les produits proposés sont décrits et présentés avec la plus grande exactitude possible. Toutefois, des variations mineures de couleur ou d'apparence peuvent exister entre les photos et le produit réel. LuxeStore ne saurait être tenu responsable des erreurs non substantielles dans la description des produits.</p>
          <p className="mt-2">Les produits sont proposés dans la limite des stocks disponibles. En cas d'indisponibilité, le client sera informé dans les meilleurs délais.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 3 — Prix</h2>
          <p>Les prix sont indiqués en euros (EUR) toutes taxes comprises. LuxeStore se réserve le droit de modifier ses prix à tout moment, étant entendu que le prix appliqué sera celui en vigueur au moment de la validation de la commande par le client.</p>
          <p className="mt-2">Les codes promotionnels sont soumis à des conditions d'utilisation spécifiques (durée de validité, montant minimum, usage unique) et ne sont pas cumulables sauf mention contraire.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 4 — Commande</h2>
          <p>Le processus de commande comprend les étapes suivantes :</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1">
            <li>Sélection des produits et ajout au panier</li>
            <li>Vérification du contenu du panier</li>
            <li>Saisie des informations de livraison</li>
            <li>Application éventuelle d'un code promotionnel</li>
            <li>Choix du mode de paiement et validation</li>
            <li>Confirmation de commande par email</li>
          </ol>
          <p className="mt-2">LuxeStore se réserve le droit de refuser toute commande en cas de suspicion de fraude ou d'abus.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 5 — Paiement</h2>
          <p>LuxeStore propose les modes de paiement suivants :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Carte bancaire :</strong> Visa, Mastercard, via Stripe (paiement sécurisé)</li>
            <li><strong>Mobile Money :</strong> MTN MoMo, Moov Money, via Kkiapay</li>
          </ul>
          <p className="mt-2">Le paiement est exigé au moment de la commande. Aucune donnée de paiement n'est stockée par LuxeStore. Les transactions sont entièrement gérées par nos prestataires de paiement certifiés.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 6 — Livraison</h2>
          <p>La livraison est gratuite pour toute commande supérieure à 50€. Les délais de livraison sont indicatifs et varient selon la destination :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Bénin :</strong> 2 à 5 jours ouvrables</li>
            <li><strong>Afrique de l'Ouest :</strong> 5 à 10 jours ouvrables</li>
            <li><strong>International :</strong> 7 à 15 jours ouvrables</li>
          </ul>
          <p className="mt-2">LuxeStore ne saurait être tenu responsable des retards de livraison imputables au transporteur ou à des événements de force majeure.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 7 — Droit de rétractation</h2>
          <p>Conformément à la réglementation en vigueur, le client dispose d'un délai de <strong>30 jours</strong> à compter de la réception du produit pour exercer son droit de rétractation, sans avoir à justifier de motifs.</p>
          <p className="mt-2">Le produit doit être retourné dans son état d'origine, non utilisé, dans son emballage d'origine. Les frais de retour sont à la charge du client sauf en cas de produit défectueux.</p>
          <p className="mt-2">Le remboursement sera effectué dans un délai de 14 jours après réception du produit retourné, par le même moyen de paiement que celui utilisé lors de la commande.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 8 — Garantie</h2>
          <p>Tous nos produits bénéficient d'une <strong>garantie de 2 ans</strong> couvrant les défauts de fabrication et de conformité. Cette garantie ne couvre pas les dommages résultant d'une utilisation anormale, d'un accident ou d'une modification du produit.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 9 — Responsabilité</h2>
          <p>LuxeStore s'engage à fournir un service de qualité mais ne saurait être tenu responsable :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Des interruptions temporaires du service pour maintenance</li>
            <li>Des dommages indirects liés à l'utilisation du site</li>
            <li>Du contenu des sites externes vers lesquels des liens peuvent renvoyer</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 10 — Propriété intellectuelle</h2>
          <p>L'ensemble des contenus du site (textes, images, logos, design) est la propriété exclusive de LuxeStore et est protégé par les lois relatives à la propriété intellectuelle. Toute reproduction, même partielle, est strictement interdite sans autorisation préalable.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 11 — Droit applicable</h2>
          <p>Les présentes CGV sont soumises au droit béninois. En cas de litige, les parties s'engagent à rechercher une solution amiable avant toute action judiciaire. À défaut, les tribunaux compétents de Cotonou seront seuls compétents.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">Article 12 — Contact</h2>
          <p>Pour toute question relative aux présentes CGV :</p>
          <p className="mt-2"><strong>LuxeStore</strong><br />Email : contact@luxestore.com<br />Téléphone : +229 XX XX XX XX<br />Adresse : Cotonou, Bénin</p>
        </section>
      </div>
    </div>
  );
}
