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

function createDate(){

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    console.log(now);
    console.log(hours);
    console.log(minutes);
    console.log(seconds);
    console.log(day);
    console.log(month);
    console.log(year);


}


export function initClock(){

    const container = document.getElementById('clock');
    const containerMessage = document.getElementById('mensajeClock');
    if (!container && !containerMessage){
        return
    }
    createClockWidget(container);
    mensajeClock(containerMessage);
    createDate();
};