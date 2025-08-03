console.log('Hello, World!');
// This is a simple JavaScript file to demonstrate git commands

// Map, Filter, and Reduce

`Map: it is used to recreate a new array by applying a function to each element of the original array`

const nums = [1, 2, 3, 4, 5];

const doubledPlusIndex = nums.map((num, index, nums) => {
    return num * 2 + index
})

console.log('Doubled plus index:', doubledPlusIndex);

`Filter: it is used to create a new array with all elements that pass the test implemented by the provided function`

const filteredEvenElements = nums.filter((
    num, index, nums
) => {
    return num % 2 === 0
})

console.log('Filtered even elements:', filteredEvenElements);

// NOTE: The filter is similar to the map function, difference is that the function returns true to keep the element in the new array, and false to remove it.

`Reduce: it is used to execute a reducer function on each element of the array, resulting in a single output value`

const reducedToSumOfSquares = nums.reduce((accumulator, currentValue, index, array) => {
    return accumulator + (currentValue * currentValue);
}, 0);
console.log('Reduced to sum of squares:', reducedToSumOfSquares);

// POLYFILLS of Map, Filter, and Reduce

// Polyfill for Map
Array.prototype.myMap = function (callback) {
    let resultArray = [];
    for (let i = 0; i < this.length; i++) {
        resultArray.push(callback(this[i], i, this))
    }
    return resultArray;
}

const testArray = [1, 2, 3, 4, 5];
const pollyfilledMap = testArray.myMap((num, i, nums) => {
    return num * 2 +
        i
}
);
console.log('Pollyfilled Map:', pollyfilledMap);

// Polyfill for Filter
Array.prototype.myFilter = function (callback) {
    let resultFilteredArray = [];
    for (i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) resultFilteredArray.push(this[i]);
    }
    return resultFilteredArray;
}

const pollyfilledFilter = testArray.myFilter((num, i, nums) => { return num % 2 === 0 });

console.log('Pollyfilled Filter:', pollyfilledFilter);

// Polyfill for Reduce

// arr.reduce((acc, curr, i, arr)=>{}, initialValue)

Array.prototype.myReduce = function (callback, initialValue) {
    let accumulator = initialValue;

    for (let i = 0; i < this.length; i++) {
        accumulator = accumulator ? callback(accumulator, this[i], i, this) : accumulator = this[i];
    }
    return accumulator;
}

const pollyfilledReduce = testArray.myReduce((acc, curr, i, arr) => {
    return acc + (curr * curr);
}, 0)

console.log('Reduced to sum of squares:', pollyfilledReduce);

// map, filter and reduce - O/P based questions
let students = [
    { name: 'Piyush', rollNumber: 31, marks: 80 },
    { name: 'Jenny', rollNumber: 15, marks: 69 },
    { name: 'Kaushal', rollNumber: 16, marks: 35 },
    { name: 'Dilpreet', rollNumber: 7, marks: 55 },
];

// Question 1 - Return only names of students in Capital
`using for loop - the conventional way`
const studentsInUpperCaseinForLoop = [];
for (let i = 0; i < students.length; i++) {
    studentsInUpperCaseinForLoop.push(students[i].name.toUpperCase());
}
console.log(studentsInUpperCaseinForLoop);

`now using map, we can do it in one line of code`
const studentsInUpperCaseFromMap = students.map((currStudent, i, arr) => currStudent.name.toUpperCase())

console.log(studentsInUpperCaseFromMap);

// Question 2 - Return only the details for those students who scored more than 60 Marks.
const studentsWithFirstClassMarks = students.filter((currentStudent) => currentStudent.marks > 60);
console.log(studentsWithFirstClassMarks);



// Question 3 - More than 60 marks and rollNumber greater than 15.

const studentsFilteredWithMarksRollNumber = students.filter((currentStudent) => currentStudent.marks > 60 && currentStudent.rollNumber > 15);
console.log(studentsFilteredWithMarksRollNumber);

// Question 4 - Sum of marks of all the students
const sumOfMarksOfAllStudents = students.reduce((acc, curr, i, arr) => acc + curr.marks, 0);
console.log("Sum of all the marks of the studnets:", sumOfMarksOfAllStudents);

//Question 5 - Return only the names for those students who scored more than 60 Marks.

const studentsNamesWithFirstClassMarks = students.filter((currStudent) => currStudent.marks > 60).map((currStudent) => currStudent.name.toUpperCase());
console.log("Names of Studnets with first class marks: ", studentsNamesWithFirstClassMarks);

// Question 6 - Return total marks for students with marks greater than 60 after 20 marks have been added to the those who scored less than 60

const totalMarksOfStudentsWithFirstClassMarksAfterGraceMarking = students.map((currStudent) => currStudent.marks > 60 ? { ...currStudent } : { ...currStudent, marks: currStudent.marks + 20 }).filter((currStudent) => currStudent.marks > 60).reduce((acc, currentStudent) => acc + currentStudent.marks, 0);

console.log(totalMarksOfStudentsWithFirstClassMarksAfterGraceMarking);
