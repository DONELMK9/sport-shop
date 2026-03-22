import { Loader2 } from 'lucide-react';

export default function Loader() {
  return (
    <div className="loader">
      <Loader2 className="spinner-icon" size={48} />
      <p>Récupération des articles de sport...</p>
    </div>
  );
}