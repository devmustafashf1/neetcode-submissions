class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */

    calculateArea(l,w)
    {
        return l*w
    }

    maxArea(heights) {
        let water=[];
        let start=0;
        let end=heights.length-1

        while(start<end)
        {
            water.push(this.calculateArea(Math.min(heights[start],heights[end]),end-start))
            if(heights[start]<heights[end]) start++
            else end--
        }

        water.sort((a,b)=>a-b) 
        return water[water.length-1]
    }
}
