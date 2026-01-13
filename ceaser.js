
    
const btnEncrypt = document.querySelector('#encrypt');
const btnDecrypt = document.querySelector('#decrypt');
const key = document.querySelector('#key');

const alphabets= ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',

                      'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']


// const shift = (alphabets.indexOf(letter)+value)%alphabets.length


document.addEventListener("DOMContentLoaded", () => {
    const btnEncrypt = document.querySelector('#encrypt');
    const btnDecrypt = document.querySelector('#decrypt');
    const key = document.querySelector('#key');
    const textarea = document.querySelector('#text');
        const alphabets = 'abcdefghijklmnopqrstuvwxyz';

    function caesarCipher(text, shiftValue, encrypt = true) {
        return text.split('').map(letter => {
            const isUpperCase = letter === letter.toUpperCase();
            const lowerLetter = letter.toLowerCase();
            
            if (!alphabets.includes(lowerLetter)) {
                return letter;
            }

            let index = alphabets.indexOf(lowerLetter);
            let newIndex = encrypt ? (index + shiftValue) % 26 : (index - shiftValue + 26) % 26;
            
            return isUpperCase ? alphabets[newIndex].toUpperCase() : alphabets[newIndex];
        }).join('');
    }
    
    btnEncrypt.addEventListener('click', () => {
        const keyValue = Number(key.value) || 0;
        textarea.value = caesarCipher(textarea.value, keyValue, true);
    });
    
    btnDecrypt.addEventListener('click', () => {
        const keyValue = Number(key.value) || 0;
        textarea.value = caesarCipher(textarea.value, keyValue, false);
    });
});

   