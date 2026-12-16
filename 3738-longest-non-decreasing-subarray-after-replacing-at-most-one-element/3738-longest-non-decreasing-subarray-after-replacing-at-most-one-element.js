/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    if(nums.length === 1) return 1;

    const left = new Array(nums.length).fill(1);
    const right = new Array(nums.length).fill(1);

    for(let i = 1; i < nums.length; i++){
        if(nums[i] >= nums[i-1]){
            left[i] = left[i - 1] + 1;
        }else{
            left[i] = 1;
        }
    }

    for(let i = right.length - 2; i >= 0; i--){
        if(nums[i] <= nums[i + 1]){
            right[i] = right[i + 1] + 1;
        }else{
            right[i] = 1;
        }
    }

    let ans = Math.max(...left);

    for(let i = 0; i < nums.length; i++){
        if(i === 0){
            ans = Math.max(ans, 1 + right[i + 1]);
        }else if(i === nums.length - 1){
            ans = Math.max(ans, left[i - 1] + 1);
        }else{
            ans = Math.max(ans, left[i - 1] + 1);

            ans = Math.max(ans, 1 + right[i + 1]);

            if (nums[i - 1] <= nums[i + 1]) {
                const count = left[i - 1] + 1 + right[i + 1];
                ans = Math.max(ans, count);
            }
        }
    }

    return ans;
};