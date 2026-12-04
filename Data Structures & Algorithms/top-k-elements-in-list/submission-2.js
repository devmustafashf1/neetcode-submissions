class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let uniq = [...new Set(nums)];
        let map = new Map(uniq.map((e, i) => [e, 0]));

        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                map.set(nums[i], map.get(nums[i]) + 1);
            }
        }

        map = new Map([...map].sort((a, b) => b[1] - a[1]));

        let ans = [];

        for (let key of map.keys()) {
            ans.push(key);

            if (ans.length === k) {
                break;
            }
        }

        return ans;
    }
}