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
 * @return {number}
 */
var goodNodes = function(root) {
    let count = 0;

    function traverse(node, maxValue){
        if(node === null) return;

        if(node.val >= maxValue){
           count++;
           maxValue = node.val;
        }

        traverse(node.left, maxValue);
        traverse(node.right, maxValue);
    }
    traverse(root, root.val);

    return count;
};