class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let ans=[]
        let map = new Map();
        let requiredNum;
        for(let i=0;i<numbers.length;i++)
        {
            map.set(numbers[i],i)
        }
        for(let i=0;i<numbers.length;i++)
        {
           requiredNum=target-numbers[i];
           if(map.has(requiredNum) && map.get(requiredNum)!=i)
           {
            ans.push(i+1,map.get(requiredNum)+1)
            return ans
           }
        }
        return ans;

        
};
}