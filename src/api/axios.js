import axios from 'axios';

// Instance Axios unique utilisée dans tout le projet
const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 5000,
});

// Intercepteur : transforme les erreurs en messages clairs en français
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'Une erreur inattendue est survenue.';

    if (error.response) {
      // Le serveur a répondu avec une erreur (404, 500...)
      if (error.response.status === 404) {
        message = 'Ressource introuvable (404).';
      } else {
        message = `Erreur serveur (${error.response.status}).`;
      }
    } else if (error.request) {
      // Le serveur n'a pas répondu du tout
      message = 'Erreur réseau : le serveur json-server est-il lancé sur le port 3001 ?';
    }

    return Promise.reject(new Error(message));
  }
);

export default api;