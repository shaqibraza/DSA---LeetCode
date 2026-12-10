/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const map = new Map();
    for(let i = 0; i < nums.length; i++){
        map.set(nums[i], i);
    }

    for(const [oldValue, newValue] of operations){
        const idx = map.get(oldValue);

        nums[idx] = newValue;
        map.delete(oldValue);
        map.set(newValue, idx);
    }

    return nums;
};