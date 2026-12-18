// 101
function yigindi(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log("101:", yigindi(5));

// 102
function oraligidaMi(son, obj) {
  return son >= obj.min && son <= obj.max;
}
console.log("102:", oraligidaMi(5, { min: 1, max: 10 }));

// 103
function oxiriTengmi(son) {
  const kv = String(son * son);
  const s = String(son);
  return kv.endsWith(s);
}
console.log("103:", oxiriTengmi(25));

// 104
function indexQosh(arr) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    res.push(arr[i] + i);
  }
  return res;
}
console.log("104:", indexQosh([10, 20, 30, 40]));

// 105
function shakarsizIchimliklar(arr) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== "cola" && arr[i] !== "fanta") {
      res.push(arr[i]);
    }
  }
  return res;
}
console.log("105:", shakarsizIchimliklar(["cola", "suv", "fanta", "choy"]));

// 106
function raqamSoni(son) {
  let n = Math.abs(son);
  if (n === 0) return 1;
  let count = 0;
  while (n > 0) {
    n = Math.floor(n / 10);
    count++;
  }
  return count;
}
console.log("106:", raqamSoni(12345));

// 107
function engKattaSon(son) {
  const s = String(son);
  let res = "";
  for (let d = 9; d >= 0; d--) {
    for (let i = 0; i < s.length; i++) {
      if (Number(s[i]) === d) {
        res += s[i];
      }
    }
  }
  return Number(res);
}
console.log("107:", engKattaSon(58321));

// 108
function randomSon(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("108:", randomSon(1, 100));

// 109
function narsissistikMi(son) {
  const s = String(son);
  const daraja = s.length;
  let sum = 0;
  for (let i = 0; i < daraja; i++) {
    sum += Number(s[i]) ** daraja;
  }
  return sum === son;
}
console.log("109:", narsissistikMi(153));

// 110
function kattaHarflarSoni(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "A" && str[i] <= "Z") {
      count++;
    }
  }
  return count;
}
console.log("110:", kattaHarflarSoni("Salom DUNYO"));
