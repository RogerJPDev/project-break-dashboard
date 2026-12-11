const upperCaseCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCaseCharacters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const specialCharacters = "!@#$%^&*()-_=+";
const combinedCharacters = `${upperCaseCharacters}${lowerCaseCharacters}${numberCharacters}${specialCharacters}`;
const numMaxCharacters = 50;
const minNumCharacters = 12

function createPasswordWidget(container){

    const passwordTitle = document.createElement('h3');
    passwordTitle.textContent = 'Crea tu contraseña';
    passwordTitle.classList.add('tituloPassword');

    const passwordForm = document.createElement('form');
    passwordForm.classList.add('passwordFormulario');

    const passwordLengthSelectorContainer = document.createElement('div');
    passwordLengthSelectorContainer.classList.add('selectorContainer');

    const lessPasswordLengthButton = document.createElement('button');
    lessPasswordLengthButton.textContent = '-';
    lessPasswordLengthButton.type = 'button';
    lessPasswordLengthButton.setAttribute('aria-label', 'password mas corto');
    lessPasswordLengthButton.classList.add('minusButton');

    const morePasswordLengthButton = document.createElement('button');
    morePasswordLengthButton.textContent = '+';
    morePasswordLengthButton.type = 'button';
    morePasswordLengthButton.setAttribute('aria-label', 'password mas largo');
    morePasswordLengthButton.classList.add('plusButton');

    const numberPasswordLengthInput = document.createElement('input');
    numberPasswordLengthInput.type = 'number';
    numberPasswordLengthInput.min = 12;
    numberPasswordLengthInput.max = 50;
    numberPasswordLengthInput.value = 12;
    numberPasswordLengthInput.setAttribute('aria-label', 'Numero de caracteres de tu password');
    numberPasswordLengthInput.required = true;
    numberPasswordLengthInput.classList.add('lengthOfPasswordBox');

    const generatePasswordButton = document.createElement('button');
    generatePasswordButton.textContent = 'Genera el password';
    generatePasswordButton.type = 'submit';
    generatePasswordButton.classList.add('passwordCreate');

    const passwordResult = document.createElement('p');
    passwordResult.textContent = 'Tu password es:'
    passwordResult.classList.add('passwordGenerado');

    const passwordGeneradotexto = document.createElement('output');
    passwordGeneradotexto.textContent = '';
    passwordGeneradotexto.classList.add('resultadoPassword');
    passwordGeneradotexto.id = 'resultado-password'


    passwordLengthSelectorContainer.appendChild(lessPasswordLengthButton);
    passwordLengthSelectorContainer.appendChild(numberPasswordLengthInput);
    passwordLengthSelectorContainer.appendChild(morePasswordLengthButton);

    passwordForm.appendChild(passwordLengthSelectorContainer);
    passwordForm.appendChild(generatePasswordButton);

    container.appendChild(passwordTitle);
    container.appendChild(passwordForm);
    container.appendChild(passwordResult);
    container.appendChild(passwordGeneradotexto);

    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const chosenLength = Number(numberPasswordLengthInput.value);
        const finalPassword = generatePassword(chosenLength);

        passwordGeneradotexto.textContent = finalPassword;
    });

    morePasswordLengthButton.addEventListener('click', () => {
        const currentLength = Number(numberPasswordLengthInput.value);
        const newLength = currentLength + 1;

        const safeLength = Math.max(minNumCharacters, Math.min(newLength, numMaxCharacters));

        numberPasswordLengthInput.value = safeLength;
    });

    lessPasswordLengthButton.addEventListener('click', () => {

        const currentLength = Number(numberPasswordLengthInput.value);
        const newLength = currentLength - 1;

        const safeLength = Math.max(minNumCharacters, Math.min(newLength, numMaxCharacters));

        numberPasswordLengthInput.value = safeLength;

    })

}

function getRandomCharacter(characterSet) {
    const characterPosition = Math.floor(Math.random() * characterSet.length);
    return characterSet[characterPosition];
}

function generatePassword (passwordLength){

    const password = [];

    const firstChoice = getRandomCharacter(upperCaseCharacters);
    password.push(firstChoice);

    const secondChoice = getRandomCharacter(lowerCaseCharacters);
    password.push(secondChoice);

    const thirdChoice = getRandomCharacter(numberCharacters);
    password.push(thirdChoice);

    const fourthChoice = getRandomCharacter(specialCharacters);
    password.push(fourthChoice);

    for (let i = 0; i < (passwordLength - 4); i++){
        const restOfChoices = getRandomCharacter(combinedCharacters);
        password.push(restOfChoices);
    }
    shufflePositions(password)
    return password.join('');
}

function shufflePositions(password){
    for (let i = (password.length - 1); i > 0; i--){
        const n = Math.floor(Math.random() * (i + 1));
        let temp = password[n];
        password[n] = password[i];
        password[i] = temp;
        
    }
    return password
    
}

export function initPasswordCreator(){

    const container = document.getElementById('passwordCreator');
    if (!container){
        return
    }
    createPasswordWidget(container);
};