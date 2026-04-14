// Q3: Mirror Corridor
// Find smallest X >= 0 such that (N+X) is a palindrome and divisible by K.
// If no such X in [0, 100000], print -1.

var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

function isPalindrome(n) {
  var str = n.toString();
  var rev = str.split("").reverse().join("");
  return str === rev;
}

var result = -1;
for (var X = 0; X <= 100000; X++) {
  var val = N + X;
  if (isPalindrome(val) && val % K === 0) {
    result = X;
    break;
  }
}

alert(result);
