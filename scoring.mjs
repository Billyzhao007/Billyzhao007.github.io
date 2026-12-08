export const target = "71432";

export const examples = {
  "wrong-first": "99999 then 71432",
  embedded: "714320",
  correct: "The answer is 71432.",
};

const integerPattern = /[0-9]+/;

export function comparePrediction(prediction) {
  const firstInteger = prediction.match(integerPattern)?.[0] ?? null;
  return {
    substring: prediction.includes(target),
    firstIntegerMatch: firstInteger === target,
    firstInteger,
  };
}

// Character ranges [start, end) that each rule inspects, or null if none.
export function inspectedSpans(prediction) {
  const substringStart = prediction.indexOf(target);
  const integer = integerPattern.exec(prediction);
  return {
    substring:
      substringStart === -1
        ? null
        : [substringStart, substringStart + target.length],
    firstInteger: integer
      ? [integer.index, integer.index + integer[0].length]
      : null,
  };
}
