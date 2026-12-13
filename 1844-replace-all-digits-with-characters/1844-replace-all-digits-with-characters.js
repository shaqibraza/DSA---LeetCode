/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    const arr = [];
    arr[0] = s[0];

    for(let i = 1; i < s.length; i++){
        if(i % 2 === 1){
            const num = Number(s[i]);
            const char = String.fromCharCode(s[i - 1].charCodeAt() + num);

            arr[i] = char;
        }else{
            arr[i] = s[i];
        }
    }

    return arr.reduce((acc, str) => acc + str, "");
};