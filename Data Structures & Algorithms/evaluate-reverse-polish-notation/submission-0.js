class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {

        let stack=[];
        for(let i=0;i<tokens.length;i++)
        {
           if(tokens[i]!=='+' && tokens[i]!=='*' && tokens[i]!=='-' && tokens[i]!=='/')
           {
            stack.push(Number(tokens[i]))
           }else if(tokens[i]=='+'){
            let elementOnTop=stack.pop()
            stack[stack.length-1]=stack[stack.length-1]+elementOnTop;
           }
           else if(tokens[i]=='-'){
            let elementOnTop=stack.pop()
            stack[stack.length-1]=stack[stack.length-1]-elementOnTop;
           }
           else if(tokens[i]=='*'){
            let elementOnTop=stack.pop()
            stack[stack.length-1]=stack[stack.length-1]*elementOnTop;
           }
           else if(tokens[i]=='/'){
            let elementOnTop=stack.pop()
            stack[stack.length-1]=Math.trunc(stack[stack.length-1]/elementOnTop)
           }
        }
        return stack.pop()

    }
}
