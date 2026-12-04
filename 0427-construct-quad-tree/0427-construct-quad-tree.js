/**
 * // Definition for a QuadTree node.
 * function _Node(val,isLeaf,topLeft,topRight,bottomLeft,bottomRight) {
 *    this.val = val;
 *    this.isLeaf = isLeaf;
 *    this.topLeft = topLeft;
 *    this.topRight = topRight;
 *    this.bottomLeft = bottomLeft;
 *    this.bottomRight = bottomRight;
 * };
 */

/**
 * @param {number[][]} grid
 * @return {_Node}
 */
var construct = function(grid) {
    
    function build(row, col, size){
        const value = grid[row][col];
        let same = true;

        for (let i = row; i < row + size; i++) {
            for (let j = col; j < col + size; j++) {
                if (grid[i][j] !== value) {
                    same = false;
                    break;
                }
            }

            if (!same) break;
        }

        if(same) return new Node(value, true);

        const half = size / 2;

        const topLeft = build(row, col, half);
        const topRight = build(row, col + half, half);
        const bottomLeft = build(row + half, col, half);
        const bottomRight = build(row + half, col + half, half);

        return new Node(
            true,
            false,
            topLeft,
            topRight,
            bottomLeft,
            bottomRight,
        )
    }

    return build(0, 0, grid.length);
};