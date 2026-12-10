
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

}















export function initPasswordCreator(){

    const container = document.getElementById('passwordCreator');
    if (!container){
        return
    }
    createPasswordWidget(container);
};