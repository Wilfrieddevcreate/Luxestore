export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Politique de confidentialité</h1>
      <p className="text-text-muted text-sm mb-10">Dernière mise à jour : 26 mars 2026</p>

      <div className="prose-custom space-y-8 text-text-secondary text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">1. Collecte des données</h2>
          <p>LuxeStore collecte les données personnelles suivantes lors de votre utilisation de notre plateforme :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Données d'identification :</strong> nom, prénom, adresse email</li>
            <li><strong>Données de livraison :</strong> adresse postale, ville, code postal</li>
            <li><strong>Données de paiement :</strong> traitées exclusivement par nos prestataires sécurisés (Stripe, Kkiapay). Nous ne stockons aucune donnée bancaire.</li>
            <li><strong>Données de navigation :</strong> cookies techniques, préférences (thème, langue)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">2. Utilisation des données</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Traiter et livrer vos commandes</li>
            <li>Gérer votre compte utilisateur</li>
            <li>Vous envoyer des emails transactionnels (confirmation de commande)</li>
            <li>Vous envoyer notre newsletter (uniquement si vous y êtes inscrit)</li>
            <li>Améliorer notre service et notre plateforme</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">3. Partage des données</h2>
          <p>Vos données ne sont jamais vendues à des tiers. Elles peuvent être partagées avec :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Stripe / Kkiapay :</strong> pour le traitement sécurisé des paiements</li>
            <li><strong>Services de livraison :</strong> pour l'expédition de vos commandes</li>
            <li><strong>Autorités légales :</strong> si requis par la loi</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">4. Sécurité</h2>
          <p>Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos données :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Chiffrement SSL/TLS pour toutes les communications</li>
            <li>Mots de passe hachés avec bcrypt (jamais stockés en clair)</li>
            <li>Authentification par tokens JWT sécurisés</li>
            <li>Paiements traités par des prestataires certifiés PCI-DSS</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">5. Cookies</h2>
          <p>Notre site utilise uniquement des cookies techniques nécessaires au fonctionnement :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>token :</strong> authentification de session (HttpOnly, 7 jours)</li>
            <li><strong>theme :</strong> préférence de thème clair/sombre (localStorage)</li>
            <li><strong>luxe-cart :</strong> contenu du panier (localStorage)</li>
          </ul>
          <p className="mt-2">Aucun cookie publicitaire ou de traçage tiers n'est utilisé.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">6. Vos droits</h2>
          <p>Conformément à la réglementation applicable, vous disposez des droits suivants :</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
            <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
            <li><strong>Droit de suppression :</strong> demander l'effacement de vos données</li>
            <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
            <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
          </ul>
          <p className="mt-2">Pour exercer vos droits, contactez-nous à <strong>contact@luxestore.com</strong>.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">7. Newsletter</h2>
          <p>Vous pouvez vous inscrire à notre newsletter pour recevoir nos offres et nouveautés. Vous pouvez vous désabonner à tout moment via le lien présent dans chaque email ou en nous contactant.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-3">8. Contact</h2>
          <p>Pour toute question relative à cette politique de confidentialité :</p>
          <p className="mt-2"><strong>LuxeStore</strong><br />Email : contact@luxestore.com<br />Adresse : 12 rue du Commerce, 75015 Paris</p>
        </section>
      </div>
    </div>
  );
}
