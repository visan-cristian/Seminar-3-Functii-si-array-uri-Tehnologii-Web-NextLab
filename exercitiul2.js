const numbers = [12, 15, 20, 25, 30, 35];
const n = 5;

const sumDivisibleByN = (numbers, n) => {
  return numbers
    .filter((num) => {
      if (num % n === 0) {
        return true;
      }
      return false;
    })
    .reduce((sum, num) => {
      return sum + num;
    }, 0);
};

console.log(sumDivisibleByN(numbers, n));
