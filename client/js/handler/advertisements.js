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
        <div class="container-add">
            <div class="container-add-item">
                <div class="flex p-2 justify-between">
                    <h4>${ad.title}</h4>
                    <p>Form ${formatDate(ad.start_date)} to ${formatDate(ad.end_date)}</p>
                    <aside>
                        ${ad.status === 'OUVERT' ? 'Available' : 'Closed'}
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
                        <p>${ad.company_address || 'Address not provided'}</p>
                        <p><em>${formatSince(ad.create_date)}</em></p>
                        <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                    </div>
                    <div class="flex justify-between mt-2">
                        <h5>About the job offer :</h5>
                        <p>${ad.contract_type || '—'}</p>
                    </div>
                    <div class="mt-4 w-3/4">
                        <h4>${ad.company_name || 'Unknown company'}<hr></h4>
                        <p class="text-pretty mt-2">${ad.description || 'No description.'}</p>
                    </div>
                    <button class="btn-learn-more mt-2" data-index = "${ad.data_index}">
                        Learn more
                        <div class="arrow-down"></div>
                    </button>
                </div>
            </div>
            <div class="text-white flex justify-end gap-4 items-center container-detail">
                <aside><em>${ad.contract_number || 0} position${ad.contract_number > 1 ? 's' : ''} available${ad.contract_number > 1 ? 's' : ''}</em></aside>
                <aside class="pr-2"><em>${ad.candidate_number || 0} application${ad.candidate_number > 1 ? 's' : ''}</em></aside>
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
        <div class="container-add">
            <div class="container-add-item">
                <div class="flex p-2 justify-between">
                    <h4>${ad.title}</h4>
                    <p>Form ${formatDate(ad.start_date)} to ${formatDate(ad.end_date)}</p>
                    <aside>
                        ${ad.status === 'OUVERT' ? 'Available' : 'Closed'}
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
                        <p>${ad.company_address || 'Address not provided'}</p>
                        <p><em>${formatSince(ad.create_date)}</em></p>
                        <p>${getContractDuration(ad.start_date, ad.end_date)}</p>
                    </div>
                    <div class="flex justify-between mt-2">
                        <h5>About the job offer :</h5>
                        <p>${ad.contract_type || '—'}</p>
                    </div>
                    <div class="mt-4 w-3/4">
                        <div>
                            <h4>${ad.company_name || 'Unknown company'} :<br>${ad.company_description}</h4><aside>Based at : ${ad.company_address}</aside><h4><hr></h4>
                                <dl>
                                    <dt>Activity sector :</dt>
                                    <dd>${ad.company_sector || ''}</dd>
                                    <dt>Our website :</dt>
                                    <dd>
                                        <a href="${ad.company_website.startsWith('http') ? ad.company_website : `https://${ad.company_website}`}"">${ad.company_website || ''}</a>
                                    </dd>
                                    <dt>Salary : ${ad.salary}.EU</dt>
                                </dl>
                        </div>
                        <p class="text-pretty mt-2">${ad.description || 'No description.'}</p>
                    </div>
                    <div class="mt-4">
                        <h4>The skills required : </h4>
                       <table>
                            <tbody>
                                ${ad.skill_required
                                  .split(',')
                                  .map(skill => `<tr><td>${skill}</td></tr>`)
                                  .join('')}
                            </tbody>
                        </table>
                    </div>
                    <button class="btn-learn-more btn-return mt-2">
                        Go back
                    </button>
                </div>
            </div>
            <div class="text-white flex justify-end gap-4 items-center container-detail">
                <aside><em>${ad.contract_number || 0} position${ad.contract_number > 1 ? 's' : ''} available${ad.contract_number > 1 ? 's' : ''}</em></aside>
                <aside class="pr-2"><em>${ad.candidate_number || 0} application${ad.candidate_number > 1 ? 's' : ''}</em></aside>
            </div>
        </div>
    `;
    mainContainer.insertAdjacentHTML("beforeend", template);

    var button = document.querySelector('.btn-return');
    button.addEventListener('click', async function() {
        mainContainer.innerHTML = "";
        await getAllAdvertisements(getAdvertisementById);
    })
}

