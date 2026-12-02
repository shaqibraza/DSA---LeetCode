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
 * @param {number} key
 * @return {TreeNode}
 */
var deleteNode = function(root, key) {
    if(root === null) return null;

    if(key < root.val){
        root.left = deleteNode(root.left, key);
    }else if(key > root.val){
        root.right = deleteNode(root.right, key);
    }else{
        if(root.left === null){
            return root.right;
        }

        if(root.right === null){
            return root.left;
        }

        let successer = root.right;

        while(successer.left !== null){
            successer = successer.left;
        }

        root.val = successer.val;

        root.right = deleteNode(root.right, successer.val);
    }

    return  root;
};