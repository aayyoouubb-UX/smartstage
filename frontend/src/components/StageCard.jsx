export default function StageCard({ stage, onDetails, onEdit, onDelete }) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold">{stage.titre}</h2>
      <p className="text-slate-600">{stage.entreprise}, {stage.ville}</p>
      <p className="mb-4 text-sm text-slate-500">Domaine : {stage.domaine}<br />Durée : {stage.duree}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <button className="btn" onClick={() => onDetails(stage.id)}>Détails</button>
        <button className="btn-2" onClick={() => onEdit(stage)}>Modifier</button>
        <button className="btn-2 text-red-700" onClick={() => onDelete(stage)}>Supprimer</button>
      </div>
    </article>
  );
}
