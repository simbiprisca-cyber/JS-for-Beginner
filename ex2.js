/*D1 ★★ Count vowels. Write countVowels(text) : loop over the letters with for...of
and count a, e, i, o, u (capital letters too). Test with "Software Development" and
"JavaScript"*/
function countVowels(text) {
    let count = 0;
    const vowels = "aeiouAEIOU";
    for (const letter of text) {
        if (vowels.includes(letter)) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("Software Development")); // 6
console.log(countVowels("JavaScript")); // 3
