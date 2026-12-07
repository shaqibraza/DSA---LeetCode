/**
 * @param {number[]} nums
 * @return {number}
 */
var subsetXORSum = function(nums) {
    let total = 0;

    function backtrack(start, xor){
        total = total + xor;

        for(let i = start; i < nums.length; i++){
            backtrack(i + 1, xor ^ nums[i]);
        }
    }
    backtrack(0, 0);

    return total;
};