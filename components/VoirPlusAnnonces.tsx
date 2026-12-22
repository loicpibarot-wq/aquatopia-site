import DownloadButton from '@/components/DownloadButton';

// Bouton « Voir plus d'annonces » sous une liste : ouvre l'appli si elle est installée (Android),
// sinon le store adapté au téléphone. `chemin` : écran de l'appli, « » pour l'accueil.
export default function VoirPlusAnnonces({ chemin = '' }: { chemin?: string }) {
  return (
    <div style={{ marginTop: 28, textAlign: 'center' }}>
      <DownloadButton className="btn btn-primary" cheminAppli={chemin}>
        Voir plus d&apos;annonces
      </DownloadButton>
    </div>
  );
}
