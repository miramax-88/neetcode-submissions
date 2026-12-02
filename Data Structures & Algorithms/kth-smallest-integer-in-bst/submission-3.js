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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        const counter = {count: k}
        return this.dfs(root, counter);
    }

    dfs(root, counter) {
        if(!root) return;
        const leftRes = this.dfs(root.left, counter);
        counter.count--;
        if (leftRes !== undefined) return leftRes;
        if(counter.count === 0) return root.val;
        const rightRes = this.dfs(root.right, counter);
        if (rightRes !== undefined) return rightRes;
    }
}
