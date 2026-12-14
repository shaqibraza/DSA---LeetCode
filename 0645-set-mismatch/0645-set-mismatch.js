/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function(nums) {
    const ans = [];
    const set = new Set();
    for(const num of nums){
        if(set.has(num)){
            ans.push(num);
        }else{
            set.add(num);
        }
    }

    for(let i = 1; i <= nums.length; i++){
        if(!set.has(i)){
            ans.push(i);
        }
    }

    return ans;
};