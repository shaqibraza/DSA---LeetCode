/**
 * @param {Object|Array} obj
 * @return {boolean}
 */
var isEmpty = function(obj) {
    const result = Object.keys(obj);

    if(result.length === 0){
        return true;
    }else{
        return false;
    }
};