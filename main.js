// obj && массив
// rest -  остаток 
// spread - 


const student = { name: "Ivan", age: 21, skills: ["js", "ccs"] };

const { name, age } = student;

const { skills: [js, css] } = student;

// student.name = 'Sara';
// student.age = 17;
// console.log(name, age);

// student.skills;
// console.log(skills);

function printStudent({ name, age }) {
    console.log(`Student ${name}, age ${age}`);
}
console.log(printStudent);

printStudent(student);

function sumAndMultiply(multiplier, ...rest) {
    const sum = rest.reduce((acc, num) => acc + num, 0);
    return multiplier * sum;
}
console.log(sumAndMultiply(2, 3, 4, 5));
// (3 + 4 + 5) * 2 = 24

const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];


const result = [
    ...arraySecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird
];
console.log(result);
// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]