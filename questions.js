const DRAG = 'Перетягніть кожну відповідь у поле навпроти потрібного терміна.';

const BANK = {

  easy: [
    { type: 'radio', q: 'Яка гілка if…else виконується, коли умова хибна?', options: ['else', 'then', 'default', 'elif'], answer: 0 },
    { type: 'radio', q: 'Що виведе console.log(typeof (5 > 3))?', options: ['boolean', 'number', 'string', 'true'], answer: 0 },
    { type: 'radio', q: 'Який цикл гарантовано виконає тіло хоча б один раз?', options: ['do…while', 'while', 'for', 'for…of'], answer: 0 },

    { type: 'checkbox', q: 'Які з перелічених є циклами в JavaScript?', options: ['for', 'while', 'do…while', 'repeat…until', 'loop'], answers: [0, 1, 2] },
    { type: 'checkbox', q: 'Які значення в JavaScript є falsy?', options: ['0', '""', 'null', '"0"', '[]'], answers: [0, 1, 2] },

    { type: 'select', q: 'Який оператор повністю перериває цикл?', options: ['break', 'continue', 'skip', 'pass'], answer: 0 },
    { type: 'select', q: 'Скільки разів виконається for (let i = 0; i < 5; i++)?', options: ['4', '5', '6', '0'], answer: 1 },

    { type: 'drag', q: DRAG, pairs: [['break', 'виходить із циклу'], ['continue', 'наступна ітерація'], ['else', 'гілка при хибній умові'], ['switch', 'вибір за значенням']] },
    { type: 'drag', q: DRAG, pairs: [['===', 'строге порівняння'], ['&&', 'логічне І'], ['!', 'логічне заперечення'], ['%', 'остача від ділення']] },

    { type: 'fill', q: 'Заповніть пропуски:', code: `let n = 7;\n___ (n % 2 === 0) {\n  console.log('парне');\n} ___ {\n  console.log('непарне');\n}`, answers: ['if', 'else'] },
    { type: 'fill', q: 'Заповніть пропуски:', code: `for (let i = 0; i ___ 3; i___) {\n  console.log(i);\n}`, answers: ['<', '++'] },

    { type: 'debug', q: 'Виправте помилку: в умові = замість порівняння. Функція має повертати true, якщо age >= 18 (напишіть age >= 18).',
      code: `function isAdult(age) {\n  if (age = 18) {\n    return true;\n  }\n  return false;\n}`, keys: ['age>=18'] },
    { type: 'debug', q: 'Виправте помилку: сума чисел від 1 до n має включати й n (напишіть i <= n).',
      code: `function sum(n) {\n  let s = 0;\n  for (let i = 1; i < n; i++) {\n    s += i;\n  }\n  return s;\n}`, keys: ['i<=n'] },

    { type: 'code', q: 'Напишіть функцію max2(a, b), що повертає більше з двох чисел (використайте if і return).',
      code: `function max2(a, b) {\n  // ваш код\n}`, keys: ['if', 'return'] },
    { type: 'code', q: 'Напишіть функцію isEven(n): true, якщо число парне (використайте % 2 і return).',
      code: `function isEven(n) {\n  // ваш код\n}`, keys: ['%2', 'return'] }
  ],

 
  mid: [
    { type: 'radio', q: 'Що виведе: let x = 0; while (x < 3) { x++ } console.log(x)?', options: ['2', '3', '4', '0'], answer: 1 },
    { type: 'radio', q: 'Чим for…in відрізняється від for…of?', options: ['for…in перебирає ключі, for…of — значення', 'for…in перебирає значення, for…of — ключі', 'Немає різниці', 'for…of працює лише з об’єктами'], answer: 0 },
    { type: 'radio', q: 'Що поверне вираз 0 || "a"?', options: ['0', '"a"', 'false', 'undefined'], answer: 1 },

    { type: 'checkbox', q: 'Які оператори змінюють хід виконання циклу?', options: ['break', 'continue', 'return (у функції)', 'typeof'], answers: [0, 1, 2] },
    { type: 'checkbox', q: 'Які вирази дадуть true?', options: ['1 == "1"', '1 === "1"', 'null == undefined', 'NaN === NaN'], answers: [0, 2] },

    { type: 'select', q: 'Яка гілка switch виконується, якщо жоден case не підійшов?', options: ['default', 'else', 'other', 'final'], answer: 0 },
    { type: 'select', q: 'Яке значення матиме i після for (var i = 0; i < 3; i++) {} ?', options: ['2', '3', 'undefined', 'ReferenceError'], answer: 1 },

    { type: 'drag', q: DRAG, pairs: [['for…of', 'перебір значень'], ['for…in', 'перебір ключів об’єкта'], ['do…while', 'умова після тіла'], ['?:', 'тернарний оператор']] },
    { type: 'drag', q: DRAG, pairs: [['||', 'перший truthy'], ['&&', 'перший falsy'], ['!', 'логічне заперечення'], ['default', 'гілка switch, якщо жоден case не підійшов']] },

    { type: 'fill', q: 'Заповніть пропуски:', code: `const grade = 95;\nswitch (true) {\n  ___ (grade >= 90): console.log('A'); ___;\n  default: console.log('B');\n}`, answers: ['case', 'break'] },
    { type: 'fill', q: 'Заповніть пропуски:', code: `for (const x ___ [1, 2, 3]) {\n  if (x === 2) ___;\n  console.log(x);\n}`, answers: ['of', 'continue'] },

    { type: 'debug', q: 'Виправте помилку: функція має рахувати парні числа (напишіть arr[i] % 2 === 0).',
      code: `function countEven(arr) {\n  let c = 0;\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] % 2 === 1) c++;\n  }\n  return c;\n}`, keys: ['%2===0'] },
    { type: 'debug', q: 'Виправте помилку: цикл нескінченний, бо i не збільшується (додайте i++).',
      code: `let i = 0;\nwhile (i < 5) {\n  console.log(i);\n}`, keys: ['i++'] },

    { type: 'code', q: 'Напишіть функцію factorial(n) (використайте цикл for і return).',
      code: `function factorial(n) {\n  // ваш код\n}`, keys: ['for', 'return'] },
    { type: 'code', q: 'Напишіть функцію countVowels(str): кількість голосних (використайте цикл for і return).',
      code: `function countVowels(str) {\n  // ваш код\n}`, keys: ['for', 'return'] }
  ],


  hard: [
    { type: 'radio', q: 'Скільки разів виконається тіло циклу do { } while (false)?', options: ['0', '1', '2', 'Нескінченно'], answer: 1 },
    { type: 'radio', q: 'Що виведе console.log(1 && 2, 0 && 2)?', options: ['2 0', '1 0', '2 2', 'true false'], answer: 0 },    { type: 'radio', q: 'Який метод масиву не можна перервати через break?', options: ['forEach', 'for…of', 'while', 'for'], answer: 0 },
    { type: 'radio', q: 'Що поверне вираз 0 || "a"?', options: ['0', '"a"', 'false', 'undefined'], answer: 1 },

    { type: 'checkbox', q: 'Які числа буде виведено: for (let i = 0; i < 5; i++) { if (i % 2) continue; console.log(i) }?', options: ['0', '1', '2', '3', '4'], answers: [0, 2, 4] },
    { type: 'checkbox', q: 'Які твердження про let у циклі for правильні?', options: ['Кожна ітерація має власну копію i', 'i доступна після циклу', 'Замикання захоплюють значення своєї ітерації', 'i піднімається зі значенням undefined'], answers: [0, 2] },

    { type: 'select', q: 'Скільки разів виконається тіло: for (let i = 0; i < 3; i++) { for (let j = 0; j < 4; j++) { } }?', options: ['7', '12', '3', '4'], answer: 1 },    { type: 'select', q: 'Мітки (label) у JS використовують разом із…', options: ['break / continue', 'return / throw', 'let / const', 'new / delete'], answer: 0 },
    { type: 'select', q: 'Яке значення матиме i після for (var i = 0; i < 3; i++) {} ?', options: ['2', '3', 'undefined', 'ReferenceError'], answer: 1 },
    
    { type: 'drag', q: DRAG, pairs: [['label: for', 'вихід із зовнішнього циклу'], ['while (true)', 'нескінченний цикл'], ['continue', 'перехід до наступної ітерації'], ['switch (true)', 'діапазони умов у case']] },    { type: 'drag', q: DRAG, pairs: [['reduce', 'згортка в одне значення'], ['Object.entries', 'пари ключ–значення'], ['isNaN', 'перевірка на NaN'], ['for await', 'асинхронні ітерації']] },
    { type: 'drag', q: DRAG, pairs: [['for (;;)', 'нескінченний цикл без умови'], ['i++', 'збільшення лічильника на 1'], ['while', 'перевірка умови перед кожною ітерацією'], ['return', 'вихід із функції разом із циклом']] },
    
    { type: 'fill', q: 'Заповніть пропуски:', code: `outer: for (let i = 0; i < 3; i++) {\n  for (let j = 0; j < 3; j++) {\n    if (j === 1) ___ ___;\n    console.log(i, j);\n  }\n}`, answers: ['continue', 'outer'] },
    { type: 'fill', q: 'Заповніть пропуски (факторіал 5):', code: `let n = 5, r = 1;\nwhile (n ___ 1) {\n  r ___ n--;\n}`, answers: ['>', '*='] },

    { type: 'debug', q: 'Виправте помилку: 1 не є простим числом (додайте перевірку n < 2).',
      code: `function isPrime(n) {\n  for (let i = 2; i < n; i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}`, keys: ['n<2'] },
    { type: 'debug', q: 'Виправте помилку: для елементів масиву потрібен for…of, а не for…in (напишіть const x of a).',
      code: `function sumPositive(a) {\n  let s = 0;\n  for (const x in a) {\n    if (x > 0) s += x;\n  }\n  return s;\n}`, keys: ['xofa'] },

    { type: 'code', q: 'Напишіть функцію fibonacci(n): n-те число Фібоначчі (використайте цикл for і return).',
      code: `function fibonacci(n) {\n  // ваш код\n}`, keys: ['for', 'return'] },
    { type: 'code', q: 'Напишіть функцію range(a, b): масив чисел від a до b (використайте for, push і return).',
      code: `function range(a, b) {\n  // ваш код\n}`, keys: ['for', 'push', 'return'] }
  ]
};