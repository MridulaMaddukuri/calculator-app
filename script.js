(function () {
  "use strict";

  const resultEl = document.getElementById("result");
  const exprEl = document.getElementById("expression");
  const keys = document.querySelector(".keys");

  /**
   * Calculator state
   */
  let buffer = "0"; // current input buffer as string
  let expressionTokens = []; // tokens like ["12", "+", "7"]
  let lastAction = null; // 'num' | 'op' | 'equals' | 'clear' | 'percent' | 'sign'

  function updateDisplay() {
    exprEl.textContent = expressionTokens.join(" ");
    resultEl.textContent = buffer;
  }

  function inputNumber(digit) {
    if (lastAction === "equals") {
      expressionTokens = [];
      buffer = "0";
    }
    if (digit === ".") {
      if (!buffer.includes(".")) buffer += ".";
      updateDisplay();
      lastAction = "num";
      return;
    }
    if (buffer === "0") buffer = digit;
    else buffer += digit;
    updateDisplay();
    lastAction = "num";
  }

  function chooseOperator(op) {
    if (lastAction === "op") {
      // replace operator
      expressionTokens[expressionTokens.length - 1] = op;
    } else {
      // push current buffer then op
      expressionTokens.push(buffer);
      expressionTokens.push(op);
      buffer = "0";
    }
    updateDisplay();
    lastAction = "op";
  }

  function clearAll() {
    buffer = "0";
    expressionTokens = [];
    updateDisplay();
    lastAction = "clear";
  }

  function toggleSign() {
    if (buffer === "0") return;
    if (buffer.startsWith("-")) buffer = buffer.slice(1);
    else buffer = "-" + buffer;
    updateDisplay();
    lastAction = "sign";
  }

  function percent() {
    const num = parseFloat(buffer);
    if (Number.isFinite(num)) {
      buffer = String(num / 100);
      updateDisplay();
      lastAction = "percent";
    }
  }

  function evaluateExpression() {
    // If last action was op, ignore equals
    if (lastAction === "op") return;

    const tokens = expressionTokens.slice();
    tokens.push(buffer);

    // Convert to RPN (shunting-yard) to correctly handle precedence
    const output = [];
    const ops = [];
    const precedence = { "+": 1, "-": 1, "*": 2, "/": 2 };

    for (const t of tokens) {
      if (["+", "-", "*", "/"].includes(t)) {
        while (ops.length && precedence[ops[ops.length - 1]] >= precedence[t]) {
          output.push(ops.pop());
        }
        ops.push(t);
      } else {
        output.push(t);
      }
    }
    while (ops.length) output.push(ops.pop());

    // Evaluate RPN
    const stack = [];
    for (const t of output) {
      if (["+", "-", "*", "/"].includes(t)) {
        const b = parseFloat(stack.pop());
        const a = parseFloat(stack.pop());
        let v = 0;
        switch (t) {
          case "+": v = a + b; break;
          case "-": v = a - b; break;
          case "*": v = a * b; break;
          case "/": v = b === 0 ? NaN : a / b; break;
        }
        stack.push(String(v));
      } else {
        stack.push(t);
      }
    }

    const result = stack.pop();
    expressionTokens = [];
    buffer = formatNumber(result);
    updateDisplay();
    lastAction = "equals";
  }

  function formatNumber(strOrNum) {
    const num = Number(strOrNum);
    if (!Number.isFinite(num)) return "Error";
    // Limit precision to avoid long floats
    const rounded = Math.round((num + Number.EPSILON) * 1e12) / 1e12;
    return rounded.toString();
  }

  keys.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const num = btn.getAttribute("data-num");
    const action = btn.getAttribute("data-action");

    if (num !== null) {
      inputNumber(num);
      return;
    }

    switch (action) {
      case "op":
        chooseOperator(btn.getAttribute("data-op"));
        break;
      case "clear":
        clearAll();
        break;
      case "sign":
        toggleSign();
        break;
      case "percent":
        percent();
        break;
      case "equals":
        evaluateExpression();
        break;
    }
  });

  // Keyboard support
  window.addEventListener("keydown", (e) => {
    const { key } = e;
    if (/^[0-9]$/.test(key)) {
      inputNumber(key);
      return;
    }
    if (key === ".") { inputNumber("."); return; }
    if (["+", "-", "*", "/"].includes(key)) { chooseOperator(key); return; }
    if (key === "Enter" || key === "=") { evaluateExpression(); return; }
    if (key === "Escape") { clearAll(); return; }
    if (key === "%") { percent(); return; }
  });
})();
