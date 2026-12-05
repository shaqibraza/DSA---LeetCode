/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function(root) {

    function traverse(node, min, max){
        if(node === null) return true;

        if(node.val <= min || node.val >= max){
            return false;
        }

        let leftAns = traverse(node.left, min, node.val);
        let rightAns = traverse(node.right, node.val, max);

        return leftAns && rightAns;
    }

    const Long_MAX_VALUE = 2n ** 63n - 1n;   // 9223372036854775807n
    const Long_MIN_VALUE = -(2n ** 63n);      // -9223372036854775808n   

    return traverse(root, Long_MIN_VALUE, Long_MAX_VALUE);
};