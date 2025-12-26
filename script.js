'use strict';
/*
const flight = 'LH6678';
const jonas = {
  name: 'jonas schimetzer',
  passport: 24765887900,
};
const checkIn = function (flightNum, passanger) {
  flightNum = 'LH778';
  passanger.name = 'Mr' + passanger.name;
  if (passanger.passport === 24765887900) {
    alert('checkIn');
  } else {
    alert('wrong passport');
  }
};

const newPassport = function (person) {
  person.passport = Math.trunc(Math.random() * 100000000000);
};
newPassport(jonas);
checkIn(flight, jonas);
// fucntion calling function
const removeSpace = function (str) {
  return str.replace(/ /g, '').toLowerCase();
};
const upperFirstWord = function (str) {
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
};
const tranformer = function (str, fn) {
  console.log(`original string is: ${str}`);
  console.log(`the new strig is: ${fn(str)}`);
};

tranformer('My Name is ibrahim abdulhakeem', removeSpace);
// function returnimg function
const greet = function (greeting) {
  return function (name) {
    console.log(`${greeting}${name}`);
  };
};
greet('hi')('jonas');
*/

// Coding Challenge #1

/* 
Let's build a simple poll app!

A poll has a question, an array of options from which people can choose, and an array with the number 
of replies for each option. This data is stored in the starter object below.

Here are your tasks:

1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
  1.1. Display a prompt window for the user to input the number of the selected option.
   The prompt should look like this:
        What is your favourite programming language?
        0: JavaScript
        1: Python
        2: Rust
        3: C++
        (Write option number)
  
  1.2. Based on the input number, update the answers array. For example, if the option is 3, 
  increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and
   if the number makes sense (e.g answer 52 wouldn't make sense, right?)
2. Call this method whenever the user clicks the "Answer poll" button.
3. Create a method 'displayResults' which displays the poll results. The method takes a string as an input 
(called 'type'), which can be either 'string' or 'array'. If type is 'array', simply display the results array as
 it is, using console.log(). This should be the default option. If type is 'string', display a string like 
 "Poll results are 13, 2, 4, 1". 
4. Run the 'displayResults' method at the end of each 'registerNewAnswer' method call.

HINT: Use many of the tools you learned about in this and the last section 😉

BONUS: Use the 'displayResults' method to display the 2 arrays in the test data. Use both the 'array' and the 
'string' option. Do NOT put the arrays in the poll object! So what shoud the this keyword look like in this
 situation?

BONUS TEST DATA 1: [5, 2, 3]
BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

GOOD LUCK 😀*/
const poll = {
  question: 'What is your favourite programming language?',
  options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
  // This generates [0, 0, 0, 0]. More in the next section 😃
  answers: new Array(4).fill(0),
  registerNewAnswer() {
    const answer = Number(
      prompt(
        `${this.question} \n ${this.options.join(
          '\n'
        )} (write the option number)`
      )
    );
    if (typeof answer === 'number' && answer < this.answers.length) {
      this.answers[answer]++;
    } else {
      console.log('pick from the options');
    }

    return answer;
  },
  displayResults(arr) {
    console.log(arr);
  },
};

// poll.registerNewAnswer();
// console.log(poll.answers);
// poll.displayResults(poll.answers);
//IIFE(immediately invoked function expression)
(function () {
  console.log('yam');
})();
