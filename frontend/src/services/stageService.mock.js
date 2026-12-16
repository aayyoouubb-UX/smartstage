// Étape 3 : version simulée (remplacée ensuite par stageService.js)
import { stages } from '../data/stages.js';

const delai = (valeur) => new Promise((resolve) => setTimeout(() => resolve(valeur), 500));

export const getStages = async () => delai([...stages]);
export const getStageById = async (id) => delai(stages.find((s) => s.id === Number(id)));
