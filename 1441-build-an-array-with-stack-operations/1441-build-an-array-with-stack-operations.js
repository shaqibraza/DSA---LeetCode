/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */
var buildArray = function(target, n) {
    const result = [];
    let j = 0;

    for(let i = 1; i <= n; i++){
        result.push("Push");

        if(i !== target[j]){
            result.push("Pop");
        }else{
            j++;
        }
        if(j === target.length) break;
    }

    return result;
};