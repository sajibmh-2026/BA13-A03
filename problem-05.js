/*function signature/sample */
function analyzeText(str) {
    if (typeof str !== "string") {
        return "Invalid";
    }
    if (str.trim() === '') {
        return "Invalid";
    }
    let words = str.split(' ');
    let longestWord = '';


    for (let i = 0; i < words.length; i++) {
        let currentWord = words[i];


        if (currentWord.length > longestWord.length) {
            longestWord = currentWord;
        }
    }
    let withoutSpace = str.split(' ').join('');
    let totalCharacters = withoutSpace.length;
    let result = {
        longwords: longestWord,
        token: totalCharacters
    };
    return result;
}
output = analyzeText("I am a little honest person")
console.log(output)