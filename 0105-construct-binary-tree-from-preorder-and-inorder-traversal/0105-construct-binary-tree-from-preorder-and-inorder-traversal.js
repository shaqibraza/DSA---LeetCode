/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
    
    function build(preStart, inStart, inEnd){
        if(inStart > inEnd) return null;

        const root = new TreeNode(preorder[preStart]);

        const inIdx = search(inStart, inEnd, root.val);
        
        const leftSubtreeSize = inIdx - inStart;

        root.left = build(preStart + 1, inStart, inIdx - 1);
        root.right = build(preStart + leftSubtreeSize + 1, inIdx + 1, inEnd);

        return root;
    }

    function search(left, right, val){
        for(let i = left; i <= right; i++){
            if(inorder[i] === val){
                return i;
            }
        }
    }

    return build(0, 0, inorder.length - 1);
};