const BASE = 6;
const cleanLength = Math.pow(10, BASE);
const cleanArr = Array.from({ length: cleanLength }).map((_, i) => i + 1);

const deletedIndices = Array.from({ length: 2 }).map(() =>
  Math.floor(Math.random() * cleanArr.length),
);

console.log(
  "DELETED INDICES: ",
  deletedIndices,
  "DELETED NUMBERS: ",
  cleanArr[deletedIndices[0]],
  cleanArr[deletedIndices[1]],
);

const givenArray = cleanArr.filter(
  (_, index) => !deletedIndices.includes(index),
);

/**
 * Идея 1 (Забросил)
 * Что-то по типу байнари сорта, но так как числа 2,
 * с помощью байнари попытаться разделить массив на две половины в которых будет по одному числу
 * И найти их в каждом из двух массивов
 *
 * Забросил когда погуглил про байнари сёрч, и придумался другой способ
 */
const idea1 = (arr) => {
  let minRange = 0;
  let maxRange = arr.length - 1;
  let modifiedArray = arr;
  let breakpoint = Math.floor((minRange + maxRange) / 2);
  let splitArrayAt;
  let reteLimit = 20;
  while (splitArrayAt === undefined && minRange <= maxRange) {
    //Проверяем число под индексом в средине массива, число должно соответствовать индексу полного массива (cleanArr[breakpoint])
    if (reteLimit <= 0) {
      break;
    }
    reteLimit -= 1;
    const diff = modifiedArray[breakpoint] - cleanArr[breakpoint];
    console.log("DIFF", diff, breakpoint, minRange, maxRange);

    if (diff === 1) {
      splitArrayAt = breakpoint;
      continue;
    }
    //Если ноль, то в первой половине удалённых чисел нет, сокращаем брейкпоинт в половину, ставим мин рендж = брейкпоинт
    if (diff === 0) {
      minRange = breakpoint + 1;
    }
    //Есчли два, то оба числа в первой половине, сокращаем брейкпоинт в половину, ставим максРендж = брейкпоинт
    if (diff === 2) {
      maxRange = breakpoint - 1;
    }

    breakpoint = Math.floor((minRange + maxRange) / 2);
  }

  console.log("Chgeck", splitArrayAt, minRange, maxRange);
};

/**
 * Не усложнять себе жизнь и просто сделать два байнари сёрча по diff, как и в прошлой идеи
 * только без всяких разделений, а просто по этой инфе взять res+1 для первого и res+2 для второго чисел
 */
const idea2 = (arr) => {
  const findIndexWithGivenDiff = (arr, targetDiff) => {
    let min = 0;
    let max = arr.length - 1;
    let res;
    while (min < max) {
      const mid = Math.floor((min + max) / 2);
      const diff = arr[mid] - (mid + 1);
      if (diff >= targetDiff) {
        res = mid;
        max = mid - 1;
      } else {
        min = mid + 1;
      }
    }
    return res;
  };
  const resIdx1 = findIndexWithGivenDiff(arr, 1);
  const resIdx2 = findIndexWithGivenDiff(arr, 2);

  return { num1: resIdx1 + 1, num2: resIdx2 + 2 };
};

/**
 * насколько я понимаю сам по себе байнари сёрч это O(logn) и если делать два, то биг О не поменяется
 * O(logn) + O(logn) = O(logn) (??)
 */
console.log("RESULTS IDEA 2", idea2(givenArray));

/**
 * Треья заключается в том чтобы пролистать по всему массиву, и смотреть на дифф с тем что должно быть в чистом массиве,
 * и если дифф выше 0, и нету нужных нам чисел, заполняем их
 * O(n) так как количество действий равняется количеству инпут даты
 */
const idea3 = (arr) => {
  let resIdx = [];
  for (let i = 0; i < arr.length; i++) {
    const diff = arr[i] - (i + 1);
    if (diff >= 1 && resIdx.length === 0) {
      resIdx.push(i + 1);
    }
    if (diff >= 2 && resIdx.length === 1) {
      resIdx.push(i + 1);
      return resIdx;
    }
  }
  return resIdx;
};

console.log("RESULTS IDEA 3", idea3(givenArray));
