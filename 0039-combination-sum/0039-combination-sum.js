/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
    const result = [];
    const path = [];

    function backtrack(start, sum){
        if(sum === target){
            result.push([...path]);
        }

        if(sum > target){
            return;
        }

        for(let i = start; i < candidates.length; i++){
            path.push(candidates[i]);

            backtrack(i, sum + candidates[i]);

            path.pop();
        }
    }
    backtrack(0, 0);

    return result;
};