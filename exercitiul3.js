const formatString = (template, params) => {
  let modified = template;

  for (let key in params) {
    if (modified.indexOf("{" + key + "}") !== -1) {
      modified = modified.replace("{" + key + "}", params[key]);
    }
  }

  return modified;
};

const result = formatString("un {substantiv} este {adjectiv}", {
  substantiv: "căluț",
  adjectiv: "drăguț",
});

console.log(result);
