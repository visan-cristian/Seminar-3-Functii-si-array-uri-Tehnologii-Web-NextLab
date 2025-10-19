const calculateAverage = (numbers) => {
  if (numbers.length === 0) return 0;

  const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0);

  return sum / numbers.length;
};

const sampleNumbers = [10, 20, 30, 40, 50];
console.log(calculateAverage(sampleNumbers));
