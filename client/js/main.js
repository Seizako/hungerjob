// /client/js/main.js

document.addEventListener("DOMContentLoaded", async () => {
  const mainContainer = document.querySelector("main");

  mainContainer.innerHTML = `
    <div class="flex flex-col items-center justify-center h-64">
      <div class="w-12 h-12 border-4 border-gray-300 border-t-[#003a9b] rounded-full animate-spin"></div>
      <p class="mt-4 text-gray-600">Chargement des offres...</p>
    </div>
  `;

  try {
    const url = "http://localhost:3000/api/advertisements/getAllAdvertisements";

    const response = await fetch(url);

    if (!response.ok) throw new Error("Erreur de réponse serveur");

    const data = await response.json();
    mainContainer.innerHTML = "";
    if (!data || data.length === 0) {
      mainContainer.innerHTML = `
        <div class="text-center text-gray-500 mt-10">
          <p>Aucune annonce trouvée pour le moment.</p>
        </div>
      `;
      return;
    }
    data.forEach((ad) => {
      const template = `
        <div class="container-add">
            <div class="container-add-item">
                <div class="flex p-2 justify-between">
                    <h4>${ad.title}</h4>
                    <p>Du ${formatDate(ad.start_date)} au ${formatDate(ad.end_date)}</p>
                    <aside>
                        ${ad.status === 'OUVERT' ? 'Disponible' : 'Fermé'}
                          <span class="inline-flex items-center justify-center w-6 h-6 text-sm font-semibold rounded-full ${
                            ad.status === 'OUVERT' ? 'bg-[#003a9b]' : 'bg-gray-400'
                          }">
                            <svg class="w-2.5 h-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 12">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5.917 5.724 10.5 15 1.5"/>
                            </svg>
                        </span>
                    </aside>
                </div>
                <div class="p-2 add-item-content">
                    <div class="flex justify-between">
                        <p>${ad.company_address || 'Adresse non renseignée'}</p>
                        <p><em>${formatSince(ad.create_date)}</em></p>
                        <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                    </div>
                    <div class="flex justify-between mt-2">
                        <h5>À propos de l'offre d'emploi :</h5>
                        <p>${ad.contract_type || '—'}</p>
                    </div>
                    <div class="mt-4 w-3/4">
                        <h4>${ad.company_name || 'Entreprise inconnue'}<hr></h4>
                        <p class="text-pretty mt-2">${ad.description || 'Pas de description.'}</p>
                    </div>
                    <button class="btn-learn-more mt-2">
                        Learn more
                        <div class="arrow-down"></div>
                    </button>
                </div>
            </div>
            <div class="text-white flex justify-end gap-4 items-center container-detail">
                <aside><em>${ad.contract_number || 0} poste${ad.contract_number > 1 ? 's' : ''} disponible${ad.contract_number > 1 ? 's' : ''}</em></aside>
                <aside class="pr-2"><em>${ad.candidate_number || 0} candidature${ad.candidate_number > 1 ? 's' : ''}</em></aside>
            </div>
        </div>
      `;
      mainContainer.insertAdjacentHTML("beforeend", template);
    });
  } catch (err) {
    console.error("Erreur :", err);
    mainContainer.innerHTML = `
      <div class="text-center text-red-500 mt-10">
        <p>Une erreur est survenue lors du chargement des annonces.</p>
      </div>
    `;
  }
});

function formatDate(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  return date.toLocaleDateString("fr-FR");
}
function getContractDuration(start, end) {
  if (!start || !end) {
    return "-";
  }

  const startDate = new Date(start);
  const endDate = new Date(end);
  const diff = (endDate - startDate) / (1000 * 60 * 60 * 24 * 30);
  return `${Math.round(diff)} mois`;
}
function formatSince(dateStr) {
  if (!dateStr) {
    return ""; 
  }
  
  const date = new Date(dateStr);
  const now = new Date();
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const nowOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffDays = Math.floor((nowOnly - dateOnly) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
     return "Crée aujourd'hui";
  }
  if (diffDays === 1) {
     return "Crée il y a 1 jour";
  }

  return `Crée il y a ${diffDays} jours`;
}
