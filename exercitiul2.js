const sumDivisibleByN = (numbers, n) => {
  return numbers
    .filter((num) => num % n === 0)
    .reduce((sum, num) => sum + num, 0);
};

const numbers = [12, 14, 20, 25, 30, 35];
const n = 5;
const result = sumDivisibleByN(numbers, n);
console.log(`Suma numerelor divizibile cu ${n} este: ${result}`);
