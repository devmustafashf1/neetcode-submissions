class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map=new Map();
        for(let i=0;i<strs.length;i++)
        {
            if(map.has(strs[i].split('').sort().join('')))
            {
                map.get(strs[i].split('').sort().join('')).push(strs[i])
            }
            else
            {
                map.set(strs[i].split('').sort().join(''),[strs[i]])
            }
        }
        let ans=[];
        //now we have anagram hash
        for(let [key,array] of map)
        {
            ans.push(array)
        }
        ans.sort((a,b)=>a.length-b.length)
        return ans
    }
}
