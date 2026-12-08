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
        let res = [];
        const q = new Queue();
        q.push(root);
        
        while(q.size() > 0) {
            const size = q.size();
            const currentLevel = [];
            
            for (let i = 0; i < size; i++) {
                let node = q.pop();
                currentLevel.push(node.val);
                if(node.left) {
                    q.push(node.left);
                }
                if(node.right) {
                    q.push(node.right);
                }
                
            }
            res.push(currentLevel);
        }

        return res;
    }
}
