/*function signature/sample */
function finalScore (omr) {
        if(omr === null || typeof omr !== 'object'){
            return "Invalid";
        }
        let right = omr.right
        let wrong = omr.wrong
        let skip = omr.skip
        if(typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number"){
            return "Invalid"
        }
        let total = right + wrong + skip;
        if(total !== 100){
            return "Invalid"
        }
        let score = (right *1) +(wrong * -0.5) + (skip * 0)

        return Math.round(score);
}
output = finalScore({ right: 67, wrong: 23, skip: 10 })
console.log(output);

