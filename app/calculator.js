const OPERATORS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => {
    if (b === 0) {
      throw new Error("Division by zero");
    }
    return a / b;
  },
};

const NUMBER_PATTERN = /^[+-]?(\d+\.?\d*|\.\d+)$/;

exports.calculate = function(expression) {
  if (typeof expression !== "string") {
    throw new TypeError("Expression must be a string");
  }

  const tokens = expression.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    throw new Error("Empty expression");
  }

  // Scanning prefix notation from right to left, every operator applies to
  // the two most recently pushed operands.
  const stack = [];
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];

    if (Object.prototype.hasOwnProperty.call(OPERATORS, token)) {
      if (stack.length < 2) {
        throw new Error(`Not enough operands for operator '${token}'`);
      }
      const left = stack.pop();
      const right = stack.pop();
      stack.push(OPERATORS[token](left, right));
    } else if (NUMBER_PATTERN.test(token)) {
      stack.push(Number(token));
    } else {
      throw new Error(`Invalid token '${token}'`);
    }
  }

  if (stack.length !== 1) {
    throw new Error("Too many operands");
  }

  return stack[0];
};
