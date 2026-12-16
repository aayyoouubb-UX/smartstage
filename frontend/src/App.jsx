import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import StageCard from './components/StageCard.jsx';
import StageForm from './components/StageForm.jsx';
import * as api from './services/stageService.js';

const filtresVides = { titre: '', ville: '' };

export default function App() {
  const [stages, setStages] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [filtres, setFiltres] = useState(filtresVides);
  const [selection, setSelection] = useState(null);
  const [edition, setEdition] = useState(null); // null, 'nouveau' ou une offre

  async function charger() {
    try {
      setStages(await api.getStages());
      setErreur('');
    } catch (e) {
      setErreur(e.message);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => { charger(); }, []);

  async function voirDetails(id) {
    try {
      setSelection(await api.getStageById(id));
    } catch (e) {
      setErreur(e.message);
    }
  }

  // Exécute une écriture puis actualise la liste
  async function operation(action) {
    try {
      await action();
      setEdition(null);
      setSelection(null);
      await charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  const enregistrer = (donnees) =>
    operation(() => edition === 'nouveau' ? api.createStage(donnees) : api.updateStage(edition.id, donnees));

  const supprimer = (stage) => {
    if (window.confirm(`Supprimer « ${stage.titre} » ?`)) operation(() => api.deleteStage(stage.id));
  };

  const villes = [...new Set(stages.map((s) => s.ville))].sort();
  const resultats = stages.filter((s) =>
    s.titre.toLowerCase().includes(filtres.titre.toLowerCase()) &&
    (!filtres.ville || s.ville === filtres.ville));

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl p-4">
        <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_12rem_auto_auto]">
          <input className="champ" placeholder="Rechercher par titre" aria-label="Rechercher par titre"
            value={filtres.titre} onChange={(e) => setFiltres({ ...filtres, titre: e.target.value })} />
          <select className="champ" aria-label="Filtrer par ville" value={filtres.ville}
            onChange={(e) => setFiltres({ ...filtres, ville: e.target.value })}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => <option key={v}>{v}</option>)}
          </select>
          <button className="btn-2" onClick={() => setFiltres(filtresVides)}>Réinitialiser</button>
          <button className="btn" onClick={() => setEdition('nouveau')}>Ajouter</button>
        </div>

        {erreur && <p role="alert" className="mb-4 rounded-md bg-red-100 p-3 text-red-800">{erreur}</p>}

        {edition && (
          <StageForm key={edition.id ?? 'nouveau'} stage={edition === 'nouveau' ? null : edition}
            onSave={enregistrer} onCancel={() => setEdition(null)} />
        )}

        {selection && (
          <section className="mb-6 rounded-lg bg-teal-50 p-4">
            <h2 className="text-xl font-semibold">{selection.titre}</h2>
            <p>{selection.entreprise}, {selection.ville}. {selection.domaine}, {selection.duree}.</p>
            <p className="my-3 whitespace-pre-line">{selection.description}</p>
            <button className="btn-2" onClick={() => setSelection(null)}>Fermer</button>
          </section>
        )}

        {chargement ? <p>Chargement des offres…</p> : (
          <>
            <p className="mb-3 text-slate-600">{resultats.length} résultat(s)</p>
            {resultats.length === 0 && <p>Aucune offre ne correspond.</p>}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {resultats.map((s) => (
                <StageCard key={s.id} stage={s} onDetails={voirDetails} onEdit={setEdition} onDelete={supprimer} />
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
