/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    let ans = 0;

    for(let i = 0; i < nums.length; i++){
        let min = nums[i];
        let max = nums[i];

        for(let j = i; j < nums.length; j++){
            if(nums[j] < min) min = nums[j];
            if(nums[j] > max) max = nums[j];

            ans += (max - min);
        }
    }

    return ans;
};