class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map=new Map();
        for(let i=0;i<nums.length;i++) {
            let requiredNum=target-nums[i]
            if(map.has(requiredNum))
                return [map.get(requiredNum), i]
            map.set(nums[i], i)
        }
        for(let i=0;i<nums.length;i++)
         if(map.exist(requiredNum))
          return(i,map.get(requiredNum))
        
        return []

    }
}
