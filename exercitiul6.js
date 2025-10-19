const sortByKey = (array, key) => {
  const arrayCopy = array.slice();

  arrayCopy.sort((a, b) => {
    let result = 0;

    if (a[key] < b[key]) {
      result = -1;
    } else if (a[key] > b[key]) {
      result = 1;
    }

    return result;
  });

  return arrayCopy;
};

const books = [
  { title: "East of Eden", pages: 601, author: "John Steinbeck" },
  { title: "Count of Monte Cristo", pages: 1276, author: "Alexandre Dumas" },
  { title: "Project Hail Mary", pages: 496, author: "Andy Weir" },
  { title: "Dune", pages: 896, author: "Frank Herbert" },
];

console.log("Sortare dupa titlu:");
console.log(sortByKey(books, "title"));

console.log("Sortare dupa numarul de pagini:");
console.log(sortByKey(books, "pages"));

console.log("Sortare dupa autor:");
console.log(sortByKey(books, "author"));
