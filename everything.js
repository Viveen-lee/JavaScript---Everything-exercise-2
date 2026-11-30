function sum(num){
  let total = 0

  if (num % 1 !== 0){
    return 'The value passed is not a number'
  }

  for (let i = 0; i <= num; i++){
    total += i;
  }
  return total;

}
console.log(sum(7));

function factorial(num){
  if (num === 1){
    return 1
  }
  return num * factorial(num - 1)
}
console.log(factorial(5));

function funkyMath(num1, num2, num3, num4){
  if (num3 == undefined && num4 == undefined){
    return num1 - num2;
  }
  else if (num4 == undefined) {
    return num1 + num2 + num3;
  }
  else{
  return (num1 + num2) / (num3 + num4);
  }
}
console.log(funkyMath(6, 2));
console.log(funkyMath(20, 20, 20));
console.log(funkyMath(8, 2, 4, 6));

let numbers = [1, 2, 6, 33, 44, 45]
let oddNumbers = []

for (let i = numbers.length - 1; i >= 0; i--){
  if (numbers[i] % 2 !== 0){
    oddNumbers.push(numbers[i]);
    numbers.splice(i, 1);
  }
}
console.log(numbers);
console.log(oddNumbers);

let me = {
  firstName: "Viveen-lee",
  lastName: "Jantjies",
  age: 21,
  favouriteColour: "pink",
  dreamCar: "Toyota Corolla Sedan"
}

me.favouriteFood = "Butter chicken curry";

delete me.age;

console.log(me);