/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root) {
        return this.dfs(root).isBalanced;
    }

    dfs(root) {
        if(root === null) {
            return {
                isBalanced: true, height : 0,
            };
        }
        const left = this.dfs(root.left);
        const right = this.dfs(root.right);

        const balanced = (left.isBalanced && right.isBalanced) &&
                        Math.abs(left.height - right.height) <= 1;

        const height = 1 + Math.max(left.height, right.height);

        return {isBalanced: balanced, height: height};
    }
}
