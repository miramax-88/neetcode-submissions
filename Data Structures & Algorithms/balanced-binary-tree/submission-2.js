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
        return this.dfs(root).balanced === true;
    }

    dfs(root) {
       if(!root) return {
        balanced: true,
        height: 0,
       };
        let left = this.dfs(root.left);
        let right = this.dfs(root.right);
       let balanced = right.balanced && left.balanced && Math.abs(left.height - right.height) <= 1;

       const height = 1 + Math.max(right.height, left.height);

       return {
        height: height,
        balanced: balanced ? true : false,
       }
    }
}
