class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        
        let maxprofit=0;
        if(prices.length<2) return 0
        let left=0;
        let right=1;
        while(left<prices.length && right<prices.length && left<right)
        {
            if(prices[right]<prices[left])
            {
                left=right;
                right++;
            }else{
                let profit=prices[right]-prices[left]
                maxprofit=Math.max(profit,maxprofit)
                right++
            }
        }
        return maxprofit;

    }
}
