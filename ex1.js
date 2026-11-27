/*D2 ★★ Palindrome. Write isPalindrome(word) that builds the reversed word with a loop
(no reverse() ), ignoring capital letters. Test: "level", "Kayak", "hello".
*/
function isPalindrome(word) {
    let cleanedWord = "";
    for (const letter of word) {
        if (/[a-zA-Z]/.test(letter)) {
            cleanedWord += letter.toLowerCase();
        }
    }
    let reversedWord = "";
    for (let i = cleanedWord.length - 1; i >= 0; i--) {
        reversedWord += cleanedWord[i];
    }
    return cleanedWord === reversedWord;
}

console.log(isPalindrome("level")); // true
console.log(isPalindrome("Kayak")); // true
console.log(isPalindrome("hello")); // false