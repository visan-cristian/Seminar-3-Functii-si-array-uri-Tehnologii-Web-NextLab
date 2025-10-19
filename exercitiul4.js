const reduce = (array, reducer, initialValue) => {
  let accumulator = initialValue;

  if (accumulator === undefined) {
    if (array.length === 0) {
      throw new TypeError("Array gol fara valoare initiala");
    }
    accumulator = array[0];
    array = array.slice(1);
  }

  for (const element of array) {
    accumulator = reducer(accumulator, element);
  }

  return accumulator;
};

const numbers = [1, 2, 3, 4, 5];
const sum = reduce(numbers, (acc, curr) => acc + curr, 0);
console.log(sum);
