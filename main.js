// Write your code below
var words = ["hello", "world", "foo", "bar"]

function filterStrings(words,maxLength) {
    
    var maxLengthArray = []
    
    for (let i = 0; i < words.length; i++) {

        if (words[i].length <= maxLength) {
            maxLengthArray.push(words[i])
        }
    
    }

    return maxLengthArray;
    
}

console.log(filterStrings(words, 3));
