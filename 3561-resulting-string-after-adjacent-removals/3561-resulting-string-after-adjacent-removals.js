/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];
    stack.push(s[0]);

    for(let i = 1; i < s.length; i++){

        const char = s[i];
        const top = String(stack[stack.length - 1]);

        const diff = Math.abs(char.charCodeAt() - top.charCodeAt())

        if((diff === 1 || diff === 25) && stack.length !== 0){
            stack.pop();
        }else{
            stack.push(s[i]);
        }
    }

    return stack.reduce((acc, str) => acc + str, "");
};