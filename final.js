// problem -----> 01
function newPrice(currentPrice, discount) {

    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid";
    }

    const discountPrice = currentPrice * discount / 100;
    const finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3);


}


// problem---->02
function validOtp(otp) {
       if(typeof otp !== "string"){
        return 'Invalid';
       }
       if(otp.length !==8){
        return false;
       }
       if(otp.startsWith('ph-')){
        return true;
       }
       return false
}

// problem ------> 03 
function finalScore(omr) {
    if (omr === null || typeof omr !== 'object') {
        return "Invalid";
    }
    let right = omr.right
    let wrong = omr.wrong
    let skip = omr.skip
    if (typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number") {
        return "Invalid"
    }
    let total = right + wrong + skip;
    if (total !== 100) {
        return "Invalid"
    }
    let score = (right * 1) + (wrong * -0.5) + (skip * 0)

    return Math.round(score);
}

// problem ------> 04

function gonoVote(array) {
if(!Array.isArray(array)){
    return "Invalid";
}
let haCount = 0;
let naCount = 0;
 
  for (let i = 0; i < array.length; i++) {
    if (array[i] === "ha") {
      haCount++;
    } else if (array[i] === "na") {
      naCount++;
    }
  }
  if(haCount > naCount){
    return true;
  }
  else if (haCount === naCount){
    return "equal";
  }
  else {
    return false
  }
}
// output = gonoVote(["ha", "na", "ha", "na"])



// problem -------> 05 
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