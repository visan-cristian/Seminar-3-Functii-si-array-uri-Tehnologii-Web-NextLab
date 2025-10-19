const birthYears = [2005, 1990, 2010, 1985, 2000];

const ages = birthYears.map((year) => {
  const currentYear = new Date().getFullYear();
  return currentYear - year;
});

const adultAges = ages.filter((age) => age > 18);

console.log(adultAges);
