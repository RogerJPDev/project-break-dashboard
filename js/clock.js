import { clockMessages } from './data/frasesForClock.js'


function createClockWidget(container){
    const clockTitle = document.createElement('h2');
    clockTitle.textContent = 'La hora actual es:';
    clockTitle.classList.add('clockTclock-title');

    const watch = document.createElement('time');
    watch.textContent = 'HH:MM:SS';
    watch.classList.add('clock-time');
    watch.id = 'hourToDisplay'

    const date = document.createElement('time');
    date.textContent = 'DD/MM/YYYY';
    date.classList.add('clock-date');
    date.id = 'dateToDisplay';

    container.appendChild(clockTitle);
    container.appendChild(watch);
    container.appendChild(date);

}

function createClockMessage(containerMessage){

    const message = document.createElement('p');
    message.textContent = 'Hay que descansar';
    message.classList.add('clock-message-text');
    message.id = 'fraseToDisplay';

    containerMessage.appendChild(message);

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

function displayTimeDateWidget(){

    const showHourTime = getCurrentDateTexts();

    const hourIs = showHourTime.timeText;
    const dateIs = showHourTime.dateText;
    

    document.getElementById('hourToDisplay').textContent = hourIs;
    document.getElementById('dateToDisplay').textContent = dateIs;
}

function phraseToDisplay(clockMessages){
    const now = new Date();
    const hoursCheck = now.getHours();
    const minutesCheck = now.getMinutes();
    let possiblePhrase = ''


    for (let i = 0; i < clockMessages.length; i++){

        if ((clockMessages[i].startMinute) <= (hoursCheck * 60 + minutesCheck)){
            possiblePhrase = clockMessages[i].message;
        
        }

    } 
    return possiblePhrase;

}

function displayPhrase(){

    const phraseContainer = document.getElementById('fraseToDisplay');
    if (!phraseContainer){
        return;
    } 

    const phrase = phraseToDisplay(clockMessages);
    phraseContainer.textContent = phrase;
}

function updateClockContent(){

    displayPhrase();
    displayTimeDateWidget();

}

export function initClock(){

    const container = document.getElementById('clock');
    const containerMessage = document.getElementById('clock-message');
    if (!container){
        return
    }
    createClockWidget(container);

    if (containerMessage){
        createClockMessage(containerMessage);
    }

    updateClockContent();
    setInterval(updateClockContent,1000)

 };