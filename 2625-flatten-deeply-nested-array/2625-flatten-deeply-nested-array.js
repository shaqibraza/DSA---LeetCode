/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function (arr, n) {
    const result = [];

    function flatten(arr, depth){
        for(const element of arr){
            if(Array.isArray(element) && depth > 0){
                flatten(element, depth - 1);
            }else{
                result.push(element);
            }
        }
    }

    flatten(arr, n);

    return result;
};