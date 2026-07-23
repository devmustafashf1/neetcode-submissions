class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let ans=[];
        for(let i=0;i<numbers.length-1;i++)
        {
            for(let j=1;j<numbers.length;j++)
            {
                if(target==numbers[i]+numbers[j])
                {
                    ans.push(i+1,j+1)
                    return ans
                }
            }

        }
        return ans
        
};
}