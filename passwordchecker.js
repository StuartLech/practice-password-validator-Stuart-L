const readline = require('readline-sync');

let input;
let lengthOk, upperOk, numberOk;

do {
  input = readline.question('Enter a password: ');

  lengthOk = input.length >= 8;

  
  upperOk = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch >= 'A' && ch <= 'Z') { upperOk = true; break; }
  }

  numberOk = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch >= '0' && ch <= '9') { numberOk = true; break; }
  }

  if (!(lengthOk && upperOk && numberOk)) {
    console.log('Password does not meet the requirements.');
    console.log('- At least 8 characters');
    console.log('- At least one uppercase letter (A-Z)');
    console.log('- At least one number (0-9)\n');
  }
} while (!(lengthOk && upperOk && numberOk));

console.log('Password accepted!');