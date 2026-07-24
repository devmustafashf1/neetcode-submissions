class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        
        let profitArr=[0]

        for(let i=0;i<prices.length;i++)
        {
            let buyPrice=prices[i]
             for(let j=i+1;j<prices.length;j++)
            {
                if(prices[j]>buyPrice)
                profitArr.push(prices[j]-buyPrice)
                else
                profitArr.push(0)
            }
        }
        profitArr.sort((a,b)=>a-b)    
        return profitArr[profitArr.length-1]

    }
}
