class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
       
        s = s.toLowerCase();
        let newS = s
    .split('')
    .filter(e =>
        (e >= 'a' && e <= 'z') ||
        (e >= '0' && e <= '9')
    )
    .join('');

     let start=0;
     let end=newS.length-1; 
      

        while(start<end)
        {
            if(newS[start]!=newS[end])
            return false
            else
            start++;
            end--
        }
        return true;
    }
}
