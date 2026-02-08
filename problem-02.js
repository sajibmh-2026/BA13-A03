//----------->problem 02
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
output = validOtp("ph-10985")
console.log(output);

