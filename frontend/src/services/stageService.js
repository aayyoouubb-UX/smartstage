const API = `${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}/stages`;

async function requete(url, method = 'GET', corps) {
  let reponse;
  try {
    reponse = await fetch(url, {
      method,
      headers: corps && { 'Content-Type': 'application/json' },
      body: corps && JSON.stringify(corps),
    });
  } catch {
    throw new Error('Serveur indisponible. Vérifiez que le backend est démarré.');
  }
  const donnees = await reponse.json().catch(() => null);
  if (!reponse.ok) throw new Error([donnees?.message ?? `Erreur ${reponse.status}`].flat().join(', '));
  return donnees;
}

export const getStages = () => requete(API);
export const getStageById = (id) => requete(`${API}/${id}`);
export const createStage = (stage) => requete(API, 'POST', stage);
export const updateStage = (id, stage) => requete(`${API}/${id}`, 'PATCH', stage);
export const deleteStage = (id) => requete(`${API}/${id}`, 'DELETE');
