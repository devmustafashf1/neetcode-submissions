class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let ss=s.split('').sort()
        let tt=t.split('').sort()
        if(s.length!=t.length) return false
        for(let i=0;i<s.length;i++)
            if(ss[i]!=tt[i]) return false

        return true
    }
}
