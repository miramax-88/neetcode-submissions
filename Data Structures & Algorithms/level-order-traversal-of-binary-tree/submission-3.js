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
     * @return {number[][]}
     */
    levelOrder(root) {
       if (!root) return [];
        const res = [];
        const q = new Queue();
        q.push(root);
        let level = 0;

        while (q.size() > 0) {
            const size = q.size();
            res[level] = [];

            for (let i = 0; i < size; i++) {
                const node = q.pop();
                res[level].push(node.val);
                if (node.left) q.push(node.left);
                if (node.right) q.push(node.right);
            }

            level++;
        }

        return res;
    }
}
