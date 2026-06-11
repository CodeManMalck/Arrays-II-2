// Write your code below

var words = ["hello", "world", "foo", "bar"];
var maxLength = 3;
var empty = [];
function filterStrings(words, maxLength) {
    if (!Array.isArray(words)) throw new TypeError("words must be an array.");
    if (!maxLength && maxLength != 0) return words;
    let arr = [];
    words.forEach(item => {
        if (item.length <= maxLength){
            arr.push(item);
        }
    });
    return arr;
}

console.log(filterStrings(words,maxLength));
// console.log(filterStrings(words));