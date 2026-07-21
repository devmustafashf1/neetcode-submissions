class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let left=[]
        let right=[]
        let product=1
        left[0]=1
        for(let i =1;i<nums.length;i++)
        {
            left[i]=left[i-1]*nums[i-1]
        }
        nums.reverse()
        product=1
        right[0]=1
        for(let i =1;i<nums.length;i++)
        {
           right[i]=right[i-1]*nums[i-1]
        }
        right.reverse()

        let ans=[]
        for(let i=0;i<nums.length;i++)
        {
            ans[i]=left[i]*right[i]
        }
        return ans
    }
}
