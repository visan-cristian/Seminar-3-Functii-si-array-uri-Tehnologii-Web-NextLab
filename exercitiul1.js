const birthYears = [2005, 1990, 2010, 1985, 2000];

const getAdultAges = (years) => {
  const currentYear = new Date().getFullYear();

  const ages = years.map((year) => {
    return currentYear - year;
  });

  const adultAges = ages.filter((age) => {
    if (age > 18) {
      return true;
    }
    return false;
  });

  return adultAges;
};

console.log(getAdultAges(birthYears));
