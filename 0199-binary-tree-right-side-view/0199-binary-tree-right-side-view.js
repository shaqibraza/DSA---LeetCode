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
 * @return {number[]}
 */
var rightSideView = function(root) {
    const result = [];

    function helper(root, result, level){
        if(root === null) return;

        if(result.length === level){
            result.push(root.val);
        }

        helper(root.right, result, level + 1);
        helper(root.left, result, level + 1);
    }

    helper(root, result, 0);

    return result;
};