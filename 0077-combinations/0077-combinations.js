/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function(n, k) {
    const result = [];
    const path = [];

    function backtrack(start){
        if(path.length === k){
            result.push([...path]);
        }

        for(let i = start; i <= n; i++){
            if(path.length > k){
                return;
            }

            path.push(i);

            backtrack(i + 1);

            path.pop();
        }
    }
    backtrack(1);

    return result;
};