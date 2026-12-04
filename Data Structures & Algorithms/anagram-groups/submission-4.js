class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let tempSTR = strs.map(s => s.split('').sort().join(''));
        tempSTR= [...new Set(tempSTR)]
        
        let map=new Map(tempSTR.map((e,i)=>[e,[]]))

        for(let i=0;i<strs.length;i++)
        {
            if(map.has(strs[i].split('').sort().join('')))
            {
                let k=strs[i].split('').sort().join('')
                let arr=map.get(k)
                arr.push(strs[i])
            }
        }
        let ans=[]

        for(let value of map.values())
        {
           ans.push(value)
        }

        return ans;
    }
}
