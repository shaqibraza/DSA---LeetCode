/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    
    // Mark existing bulbs' coverage
    for(let i = 0; i < n; i++){
        if(lights[i] > 0){
            const left = Math.max(0, i - lights[i]);
            const right = Math.min(n - 1, i + lights[i]);

            diff[left]++;
            diff[right + 1]--;
        }
    }

    let ans = 0;
    let coverage = 0;

    for(let i = 0; i < n; i++){
        coverage += diff[i];

        if(coverage === 0){
            ans++;

            // Additional bulb at i + 1
            // It covers [i, i + 2]
            const end = Math.min(n - 1, i + 2);

            diff[i]++;
            diff[end + 1]--;

            coverage++;
        }
    }

    return ans;
};