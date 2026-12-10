const STORAGE_KEY = 'dashboard-links';
const savedLinks = localStorage.getItem(STORAGE_KEY);
let arrayLinks = JSON.parse(savedLinks) || [];




function createItemsLinkWidget(container){

    const linkTitle = document.createElement('h3');
    linkTitle.textContent = 'Añade tus links aquí:';
    linkTitle.classList.add('tituloContainer');

    const linkForm = document.createElement('form');
    linkForm.classList.add('formStyle');

    const linkName  = document.createElement('input');
    linkName.type = 'text';
    linkName.placeholder = 'Dale nombre a tu link';
    linkName.setAttribute('aria-label', 'Dale nombre a tu link');
    linkName.required = true;
    linkName.classList.add('inputStyle');

    const linkAddress = document.createElement('input');
    linkAddress.type = 'url';
    linkAddress.placeholder = 'Aqui va tu URL, tiene que empezar por https://';
    linkAddress.setAttribute('aria-label', 'Aqui va tu URL');
    linkAddress.required = true;
    linkAddress.classList.add('inputStyle');


    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Guardar Enlace';
    submitButton.classList.add('submitButton');

    const listOfLinks = document.createElement('ul');
    listOfLinks.classList.add('ulStyle');

    linkForm.appendChild(linkName);
    linkForm.appendChild(linkAddress);
    linkForm.appendChild(submitButton);

    container.appendChild(linkTitle);
    container.appendChild(linkForm);
    container.appendChild(listOfLinks);

    linkForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const usedName = linkName.value.trim();
        const usedUrl = linkAddress.value.trim();

        if (usedName.length === 0){
            return
        };
        if (!(usedUrl.startsWith('https://') || usedUrl.startsWith('http://'))){
            return
        };

        const linkInList = 
            {
                id: crypto.randomUUID(),
                name: usedName,
                url: usedUrl,
            }
        
        arrayLinks.push(linkInList);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arrayLinks));
        createLinkList(arrayLinks, listOfLinks);
        linkForm.reset();
        
    });
    
    createLinkList(arrayLinks, listOfLinks);
};

function createLinkList(links, list) {
    list.replaceChildren()
    links.forEach((link) => {
        const linkItem = document.createElement('li');
        linkItem.classList.add('link-item');

        const anchor = document.createElement('a');
        anchor.classList.add('link-button');
        anchor.href = link.url;
        anchor.textContent = link.name;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('link-delete');
        deleteButton.type = 'button';
        deleteButton.textContent = '×';
        deleteButton.setAttribute('aria-label', `Eliminar ${link.name}`);

        deleteButton.addEventListener('click', () => {
            const deletedLink = link.id;
            arrayLinks = arrayLinks.filter((savedLink) => savedLink.id !== deletedLink);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(arrayLinks));
            createLinkList(arrayLinks, list);
        }) 
        linkItem.append(anchor, deleteButton);
        list.appendChild(linkItem);
    });

}
export function initLinkWidget(){

    const container = document.getElementById('linksInteres');
    if (!container){
        return
    }
    createItemsLinkWidget(container);  
};

