import { useState } from 'react';

const champs = { titre: 150, entreprise: 100, ville: 100, domaine: 100, duree: 50, description: 5000 };

export default function StageForm({ stage, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(Object.keys(champs).map((c) => [c, stage?.[c] ?? ''])));
  const [envoi, setEnvoi] = useState(false);

  async function soumettre(e) {
    e.preventDefault();
    setEnvoi(true);
    await onSave(form);
    setEnvoi(false);
  }

  return (
    <form onSubmit={soumettre} className="mb-6 grid gap-3 rounded-lg border border-teal-700 bg-white p-4 sm:grid-cols-2">
      <h2 className="text-lg font-semibold sm:col-span-2">{stage ? 'Modifier l’offre' : 'Ajouter une offre'}</h2>
      {Object.entries(champs).map(([nom, max]) => {
        const Champ = nom === 'description' ? 'textarea' : 'input';
        return (
          <label key={nom} className={`capitalize ${nom === 'description' ? 'sm:col-span-2' : ''}`}>
            {nom === 'duree' ? 'durée' : nom}
            <Champ className="champ" required maxLength={max} value={form[nom]}
              onChange={(e) => setForm({ ...form, [nom]: e.target.value })} />
          </label>
        );
      })}
      <div className="flex gap-2 sm:col-span-2">
        <button className="btn" disabled={envoi}>Enregistrer</button>
        <button type="button" className="btn-2" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  );
}
