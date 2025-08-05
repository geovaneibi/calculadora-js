const display = document.getElementById('display')
const btns = document.getElementById('keys-container')

let valorDisplay = '0'
let primeiroNum = null
let operacao = null

function calculadora(e) {
    const btn = e.target
    if (!btn.classList.contains('key')) return;

    const action = btn.getAttribute('data-action')
    const valor = btn.textContent;

    if (!action) {
        if (valorDisplay === '0') {
            valorDisplay = valor
        }
        else {
            valorDisplay += valor
        }
    }
    else {
        switch (action) {

            case 'clear':
                valorDisplay = '0'
                primeiroNum = null
                operacao = null
                break

            case 'sign':
                valorDisplay = parseFloat(valorDisplay) * -1
                break

            case 'percent':
                valorDisplay = String(parseFloat(valorDisplay) / 100);
                break;
            case 'divide':
                primeiroNum = parseFloat(valorDisplay);
                valorDisplay = '0';
                operacao = 'divide';
                break;
                case 'multiply':
                    primeiroNum = parseFloat(valorDisplay)
                    valorDisplay = '0';
                    operacao = 'multiply';
                    break;
            case 'subtract':
                primeiroNum = parseFloat(valorDisplay)
                valorDisplay = '0';
                operacao = 'subtract';
                break;
            case 'add':
                primeiroNum = parseFloat(valorDisplay);
                valorDisplay = '0';
                operacao = 'add';
                break
            case 'equals':
                if (operacao) {
                    const segundoNum = parseFloat(valorDisplay);

                    if (operacao === 'divide') {
                        valorDisplay = String(primeiroNum / segundoNum);
                    }
                    else if (operacao === 'multiply') {
                        valorDisplay = String(primeiroNum * segundoNum)
                    }
                    else if (operacao === 'subtract') {
                        valorDisplay = String(primeiroNum - segundoNum)
                    }
                    else if (operacao === 'add') {
                        valorDisplay = String(primeiroNum + segundoNum)
                    }
                    primeiroNum = null;
                    operacao = null;
                }
                break


        }
    }


    display.textContent = valorDisplay;



}
display.textContent = valorDisplay;
btns.addEventListener('click', calculadora)
