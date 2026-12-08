/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let minDiff = Infinity;
    let ans = 0;

    const n = nums.length;
    let totalSum = 0;
    for(const num of nums){
        totalSum += num;
    }

    let leftSum = 0;

    for(let i = 0; i < n; i++){
        leftSum += nums[i];

        const leftAvg = Math.floor(leftSum / (i + 1));

        const rightSum = totalSum - leftSum;

        let rightAvg = 0
        if(rightSum !== 0){
            rightAvg = Math.floor(rightSum / (n - i - 1));
        }

        const diff = Math.abs(leftAvg - rightAvg);

        if(diff < minDiff){
            minDiff = diff;
            ans = i;
        }
    }

    return ans;
};