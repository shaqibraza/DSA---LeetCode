/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function(nums, n) {
    const ans = new Array(2 * n).fill(0);
    let j = 0;
    for(let i = 0; i < n; i++){
        ans[j++] = nums[i];
        ans[j++] = nums[i + n];
    }
    return ans;
};