const arrayLinks = [
    {
        id: 1,
        name:'google',
        url:'https://www.google.com'
    },
    {
        id: 2,
        name:'mdn',
        url:'https://www.mdn.com'
    }
]



function createItemsLinkWidget(container){

    const linkTitle = document.createElement('h3');
    linkTitle.textContent = 'Añade tus links aquí:';

    const linkForm = document.createElement('form');

    const linkName  = document.createElement('input');
    linkName.type = 'text';
    linkName.placeholder = 'Dale nombre a tu link';
    linkName.setAttribute('aria-label', 'Dale nombre a tu link');
    linkName.required = true;

    const linkAddress = document.createElement('input');
    linkAddress.type = 'url';
    linkAddress.placeholder = 'Aqui va tu URL, tiene que empezar por https://';
    linkAddress.setAttribute('aria-label', 'Aqui va tu URL');
    linkAddress.required = true;


    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Guardar Enlace';

    const listOfLinks = document.createElement('ul')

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
                url: `${usedUrl}`,
            }
        
        arrayLinks.push(linkInList);
        createLinkList(arrayLinks, listOfLinks);
        console.log(arrayLinks);
        
    });
    
    createLinkList(arrayLinks, listOfLinks);
};

function createLinkList(links, list) {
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

