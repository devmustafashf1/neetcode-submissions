class Solution {
    encode(strs) {
        return strs.length + "#" + strs.join("jimmy");
    }

    decode(str) {
        let index = str.indexOf("#");
        let count = Number(str.slice(0, index));
        let data = str.slice(index + 1);

        if (count === 0) return [];

        return data.split("jimmy");
    }
}