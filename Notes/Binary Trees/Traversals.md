# DFS (RECURSIVE)
> Explore as deep as possible along each branch before backtracking

## [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)

__Observation__ The depth of a tree rooted at any node is `1 +` the larger of the depths of its left and right subtrees. This naturally breaks into identical smaller subproblems

__Algorithm__ If the current node is `null`, return `0` (base case). Otherwise, recursively compute the depth of the left subtree and the right subtree, take the maximum of the two, and add `1` for the current node

```cpp
int maxDepth(TreeNode* root) 
{
    if (root == nullptr) return 0;

    int left = maxDepth(root->left);
    int right = maxDepth(root->right);

    return 1 + max(left, right);
}
```
__Time:O(N) & Space:O(H)__ (H = height of tree, due to recursion stack)

__Mistakes__ Forgot the base case for `null` node or forgot to add `1` for the current node

---

# BFS (LEVEL ORDER)
> Explore the tree level by level using a queue, visiting all nodes at depth `d` before depth `d+1`

## [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/)

__Observation__ To process nodes level by level, we need to know how many nodes belong to the current level before moving to the next. The queue size at the start of each iteration gives exactly that count

__Algorithm__ Push the root into a queue. While the queue is not empty, record its current size as `levelSize` (number of nodes in this level). Pop exactly `levelSize` nodes, add their values to a temporary list, and push their children into the queue. Add the temporary list to the result. Repeat until the queue is empty

```cpp
vector<vector<int>> levelOrder(TreeNode* root) 
{
    vector<vector<int>> result;
    if (root == nullptr) return result;

    queue<TreeNode*> q;
    q.push(root);

    while (!q.empty()) 
    {
        int levelSize = q.size();
        vector<int> level;

        for (int i = 0; i < levelSize; i++) 
        {
            TreeNode* node = q.front();
            q.pop();
            level.push_back(node->val);

            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }

        result.push_back(level);
    }

    return result;
}
```
__Time:O(N) & Space:O(N)__ 

__Mistakes__ Forgot to capture `q.size()` before the inner loop, causing the level boundaries to break

---

# Extra Problems:-  

## [Minimum Depth of Binary Tree](https://leetcode.com/problems/minimum-depth-of-binary-tree/)

__Pattern__ BFS (LEVEL ORDER) 
__Algorithm__ Same level-order traversal, but return as soon as a leaf node (no left and no right child) is found — the current level is the answer

---
