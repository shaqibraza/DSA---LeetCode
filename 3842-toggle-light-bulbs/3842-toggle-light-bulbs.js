/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const set = new Set();

    for(const bulb of bulbs){
        if(set.has(bulb)){
            set.delete(bulb);
        }else{
            set.add(bulb);
        }
    }

    return [...set].sort((a, b) => a - b);
};