/*const hours = getHours();
const minutes = getMinutes();
const seconds = getSeconds();
const day = getDay();
const month = getMonth();
const year = getYear();*/


function createClockWidget(container){
    const clockTitle = document.createElement('h3');
    clockTitle.textContent = 'La hora actual es:';
    clockTitle.classList.add('clockTitulo');

    const watch = document.createElement('time');
    watch.textContent = 'HH:MM:SS';
    watch.classList.add('clockFormat');

    const date = document.createElement('time');
    date.textContent = 'DD/MM/YYYY';
    date.classList.add('dateFormat');

    container.appendChild(clockTitle);
    container.appendChild(watch);
    container.appendChild(date);

}

function mensajeClock(containerMessage){

    const frase = document.createElement('p');
    frase.textContent = 'Hay que descansar';
    frase.classList.add('fraseFormat');

    containerMessage.appendChild(frase);

}

function getCurrentDateTexts() {
    const now = new Date();

    const hours = addZeroInfrontOf(now.getHours());
    const minutes = addZeroInfrontOf(now.getMinutes());
    const seconds = addZeroInfrontOf(now.getSeconds());
    const day = addZeroInfrontOf(now.getDate());
    const month = addZeroInfrontOf(now.getMonth() + 1);
    const year = now.getFullYear();

    return {
        timeText: `${hours}:${minutes}:${seconds}`,
        dateText: `${day}/${month}/${year}`,
    };
}

function addZeroInfrontOf(elementNeedsZero){

    const convertToString = elementNeedsZero.toString();
    const addZero = convertToString.padStart(2, '0');
    return addZero

}

export function initClock(){

    const container = document.getElementById('clock');
    const containerMessage = document.getElementById('mensajeClock');
    if (!container){
        return
    }
    createClockWidget(container);

    if (containerMessage){
        mensajeClock(containerMessage);
    }

    createDate();
};