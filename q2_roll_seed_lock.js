// Q2: Roll-Seed Lock
// Apply 3 transformation steps, then check if result is 3-digit
// and its middle digit equals seed.

var N = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed (0-9):"));

var current = N;

for (var i = 0; i < 3; i++) {
  if (current % 2 === 0) {
    current = current / 2 + seed;
  } else {
    current = current * 3 - seed;
  }
}

var middleDigit = Math.floor(current / 10) % 10;

if (current >= 100 && current <= 999 && middleDigit === seed) {
  alert("YES, " + current);
} else {
  alert("NO, " + current);
}
