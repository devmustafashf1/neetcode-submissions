class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map=new Map();
        let ans=[]
        for(let i=0;i<nums.length;i++)
        {
           map.set(nums[i],(map.get(nums[i])||0)+1)
        }

        for(let [element,count] of map)
        {
            ans.push({element,count})
        }
        ans.sort((a,b)=>b.count-a.count)
        let final=ans.slice(0,k).map((item)=>item.element)
        return final
    }
}
