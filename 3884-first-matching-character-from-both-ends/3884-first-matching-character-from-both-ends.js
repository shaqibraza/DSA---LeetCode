/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    let ans = -1;

    for(let i = 0; i < s.length; i++){
        if(s[i] === s[s.length - i - 1]){
            ans = i;
            break;
        }
    }

    return ans;
};