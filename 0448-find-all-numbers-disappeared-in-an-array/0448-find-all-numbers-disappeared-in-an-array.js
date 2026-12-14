/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function(nums) {
    const set = new Set();
    for(const num of nums){
        set.add(num);
    }

    const ans = [];

    for(let i = 1; i <= nums.length; i++){
        if(!set.has(i)){
            ans.push(i);
        }
    }

    return ans;
};