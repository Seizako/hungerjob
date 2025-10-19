const url = "http://localhost:3000/api/advertisements/";

const mainContainer = document.querySelector("main");

export async function getAllAdvertisements(getAdvertisementById){
    try {
        const response = await fetch(url + 'getAllAdvertisements');
        
        if (!response.ok) {
            throw new Error("Server response error");
        }
        
        const data = await response.json();
        console.log(data)
        mainContainer.innerHTML = "";
        if (!data || data.length === 0) {
            mainContainer.innerHTML = `
                <div class="text-center text-gray-500 mt-10">
                    p>No ads found at this time.</p>
                </div>
            `;
            return;
        }
        data.forEach((ad) => {
            displayAllAds(ad);
        });

        if(getAdvertisementById) {
            getAdvertisementById();
        }
    } catch (err) {
        console.error("Error :", err);
        displayError();
    }
};

export async function getAdvertisementById(){
    var buttons = document.querySelectorAll('.btn-learn-more');
    buttons.forEach(button => {
        button.addEventListener("click", async () => {
            try {
                const response = await fetch(url + 'getAdvertisementById?data_index=' + button.getAttribute('data-index'));
        
                if (!response.ok) throw new Error("Server response error");
        
                const data = await response.json();
                if (!data || data.length === 0) {
                    mainContainer.innerHTML = `
                        <div class="text-center text-gray-500 mt-10">
                            p>No ads found at this time.</p>
                        </div>
                    `;
                    return;
                }
                mainContainer.innerHTML = "";
                displayAd(data);
            } catch (error) {
                console.error("Error :", error);

                const err = displayError();
                mainContainer.replaceChildren("");
                mainContainer.innerHTML = err;
                setTimeout(() => {
                    mainContainer.innerHTML = "";
                    getAllAdvertisements(function(){getAdvertisementById()});
                }, '5000');
            }
        })
    });    
}
function displayError() {
    return mainContainer.innerHTML = `
        <div class="text-center text-red-500 mt-10">
            <p>An error occurred while loading the advertisements.</p>
        </div>
    `;
}
function displayAllAds(ad) {
    const template = `
        <div class="border-4 border-[#003a9b] rounded-xl shadow-lg w-11/12 sm:w-4/5 mx-auto my-6 p-1 bg-[#003a9b] hover:scale-[1.01] transition-transform duration-200">
            <div class="bg-[#E4144F] text-white rounded-t-lg flex justify-between items-center p-4">
                <h3 class="text-lg sm:text-xl font-semibold truncate">${ad.title}</h3>
                <div class="text-right text-sm">
                    <p>From ${formatDate(ad.start_date)} to ${formatDate(ad.end_date)}</p>
                    <span class="${ad.status === 'OUVERT' ? 'text-green-200' : 'text-gray-300'} font-semibold">
                        ${ad.status === 'OUVERT' ? 'Available' : 'Closed'}
                    </span>
                </div>
            </div>
            <div class="bg-white text-black p-5 rounded-b-lg">
                <div class="flex justify-between text-sm text-gray-700 mb-2">
                    <p>${ad.company_address || 'Address not provided'}</p>
                    <p><em>${formatSince(ad.create_date)}</em></p>
                    <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                </div>
                <div class="mb-3">
                    <h4 class="text-[#E4144F] font-semibold mb-1">${ad.company_name || 'Unknown company'}</h4>
                    <p class="text-gray-700 text-sm line-clamp-3">${ad.description || 'No description provided.'}</p>
                </div>
                <hr class="border-[#E4144F] my-3">
                <div class="flex justify-between items-center mt-3">
                    <p class="text-[#003a9b] text-sm font-medium">${ad.contract_type || '—'} • ${getContractDuration(ad.start_date, ad.end_date)}</p>
                    <button 
                        class="btn-learn-more bg-[#E4144F] hover:bg-[#c30f43] text-white px-4 py-2 rounded-full text-sm shadow-md transition-all duration-200" 
                        data-index="${ad.data_index}">
                        Learn more
                    </button>
                </div>
                <div class="flex justify-end gap-3 text-gray-500 text-xs mt-3">
                    <span>${ad.contract_number || 0} position${ad.contract_number > 1 ? 's' : ''}</span>
                    <span>${ad.candidate_number || 0} application${ad.candidate_number > 1 ? 's' : ''}</span>
                </div>
            </div>
        </div>
    `;
    mainContainer.insertAdjacentHTML("beforeend", template);
}

function formatDate(dateStr) {
        if (!dateStr) {
            return "-";
        }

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
    return `${Math.round(diff)} month(s)`;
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
        return "Created today";
    }
    if (diffDays === 1) {
        return "Created 1 day ago";
    }
    
    return `Created ${diffDays} days ago`;
}
function displayAd(ad) {
    const template = `
        <div class="border-4 border-[#003a9b] rounded-xl shadow-lg w-11/12 sm:w-4/5 mx-auto my-8 p-1 bg-[#003a9b]">
            <div class="bg-[#E4144F] text-white rounded-t-lg flex justify-between items-center p-4">
                <h3 class="text-xl sm:text-2xl font-semibold">${ad.title}</h3>
                <div class="text-right">
                    <p class="text-sm">Form ${formatDate(ad.start_date)} to ${formatDate(ad.end_date)}</p>
                    <span class="font-semibold ${ad.status === 'OUVERT' ? 'text-green-200' : 'text-gray-200'}">
                        ${ad.status === 'OUVERT' ? 'Available' : 'Closed'}
                    </span>
                </div>
            </div>
            <div class="bg-white text-black p-6 rounded-b-lg">
                <div class="flex justify-between text-sm text-gray-700 mb-2">
                    <p>${ad.company_address || 'Address not provided'}</p>
                    <p><em>${formatSince(ad.create_date)}</em></p>
                    <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                </div>
                <div class="mb-4">
                    <h5 class="font-semibold text-[#003a9b] mb-1">About the job offer:</h5>
                    <p>${ad.contract_type || '—'}</p>
                </div>
                <div class="mb-4">
                    <h4 class="text-xl font-semibold text-[#E4144F]">${ad.company_name || 'Unknown company'} :</h4>
                    <p class="italic">${ad.company_description || 'No company description provided.'}</p>
                    <p class="mt-1 text-sm text-gray-700"><strong>Based at:</strong> ${ad.company_address || '-'}</p>
                    <hr class="border-[#E4144F] my-3">
                    <dl class="text-sm">
                        <dt class="font-semibold text-[#003a9b]">Activity sector :</dt>
                        <dd>${ad.company_sector || '-'}</dd>
                        <dt class="font-semibold text-[#003a9b] mt-2">Our website :</dt>
                        <dd>
                            ${
                                ad.company_website
                                    ? `<a href="${ad.company_website.startsWith('http') ? ad.company_website : `https://${ad.company_website}`}" target="_blank" class="text-[#E4144F] underline">${ad.company_website}</a>`
                                    : `<span class="text-gray-400">No website</span>`
                            }
                        </dd>
                        <dt class="font-semibold text-[#003a9b] mt-2">Salary :</dt>
                        <dd>${ad.salary ? `${ad.salary} €` : 'Not specified'}</dd>
                    </dl>
                </div>
                <p class="text-gray-800 mb-4">${ad.description || 'No description provided.'}</p>
                <div class="mb-4">
                    <h4 class="font-semibold text-[#E4144F] mb-2">The skills required :</h4>
                    <ul class="list-disc ml-6 text-gray-700">
                        ${ad.skill_required
                            .split(',')
                            .map(skill => `<li>${skill.trim()}</li>`)
                            .join('')}
                    </ul>
                </div>
                <div class="flex justify-between text-sm text-gray-600 mt-4">
                    <aside><em>${ad.contract_number || 0} position${ad.contract_number > 1 ? 's' : ''} available${ad.contract_number > 1 ? 's' : ''}</em></aside>
                    <aside><em>${ad.candidate_number || 0} application${ad.candidate_number > 1 ? 's' : ''}</em></aside>
                </div>
                <div class="flex justify-end mt-6">
                    <button class="btn-learn-more btn-return bg-[#003a9b] hover:bg-[#002b75] text-white px-6 py-2 rounded-full shadow-md transition-all duration-200">
                        ← Go back
                    </button>
                </div>
            </div>
        </div>
    `;

    mainContainer.innerHTML = template;

    const button = document.querySelector('.btn-return');
    button.addEventListener('click', async () => {
        mainContainer.innerHTML = "";
        await getAllAdvertisements(getAdvertisementById);
    });
}
