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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        if (!subRoot) return true;
        if (!root) return false;

        if (this.sameTree(root, subRoot)) return true;
        let left = this.isSubtree(root.left, subRoot);
        let right = this.isSubtree(root.right, subRoot);
        
        return left || right;
    }

    sameTree(root, subRoot) {
        if (!root && !subRoot) return true;
        if (!root || !subRoot) return false;
        if (root.val !== subRoot.val) return false;

        let left = this.sameTree(root.left, subRoot.left);
        let right = this.sameTree(root.right, subRoot.right);
        
        return right && left;
     }
}
