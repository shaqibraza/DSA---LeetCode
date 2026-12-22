/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const map = new Map();
    let ans = 0;

    for(const str of s){
        map.set(str, (map.get(str) || 0) + 1);
    }

    const sorted = [...map.entries()].sort((a, b) => a[1] - b[1]);

    let i = 0;
    while(map.size > k){
        const [element, freq] = sorted[i]; 
        ans += freq;
        map.delete(element);
        i++;
    }

    return ans;
};