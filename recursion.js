/** product: calculate the product of an array of numbers. */

// function product(nums) {
//   if (!nums || nums.length === 0) return 1;
//   return nums[0] * product(nums.slice(1));
// }

function product(nums, idx = 0) {
  if (idx === nums.length) return 1;
  return nums[idx] * product(nums, idx + 1);
}

/** longest: return the length of the longest word in an array of words. */

// function longest(words) {
//   if (!words || words.length === 0) return 0;
//   let restLongest = longest(words.slice(1));
//   return Math.max(words[0].length, restLongest);
// }

function longest(words, idx = 0, longestSoFar = 0) {
  if (idx === words.length) return longestSoFar;
  longestSoFar = Math.max(words[idx].length, longestSoFar);
  return longest(words, idx + 1, longestSoFar);
}

/** everyOther: return a string with every other letter. */

// function everyOther(str) {
//   if (!str || str.length === 0) return "";
//   if (str.length === 1) return str;
//   return str[0] + everyOther(str.slice(2));
// }

function everyOther(str, idx = 0, newStr = "") {
  if (idx >= str.length) return newStr;
  newStr += str[idx];
  return everyOther(str, idx + 2, newStr);
}

/** isPalindrome: checks whether a string is a palindrome or not. */

// function isPalindrome(str) {
//   if (str.length <= 1) return true;
//   if (str[0] !== str[str.length - 1]) return false;
//   return isPalindrome(str.slice(1, str.length - 1));
// }

function isPalindrome(str, idx = 0) {
  let leftIdx = idx;
  let rightIdx = str.length - idx - 1;
  if (leftIdx >= rightIdx) return true;
  if (str[leftIdx] !== str[rightIdx]) return false;
  return isPalindrome(str, idx + 1);
}

/** findIndex: return the index of val in arr (or -1 if val is not present). */

// function findIndex(arr, val) {
//   if (!arr || arr.length === 0) return -1;
//   if (arr[0] === val) return 0;
//   const idxInRest = findIndex(arr.slice(1), val);
//   return idxInRest === -1 ? -1 : 1 + idxInRest;
// }

function findIndex(arr, val, idx = 0) {
  if (idx === arr.length) return -1;
  if (arr[idx] === val) return idx;
  return findIndex(arr, val, idx + 1);
}

/** revString: return a copy of a string, but in reverse. */

// function revString(str) {
//   if (str.length <= 1) return str;
//   return revString(str.slice(1)) + str[0];
// }

function revString(str, idx = 0, newStr = "") {
  if (newStr.length === str.length) return newStr;
  newStr += str[str.length - 1 - idx];
  return revString(str, idx + 1, newStr);
}

/** gatherStrings: given an object, return an array of all of the string values. */

// function gatherStrings(obj) {
//   let results = [];
//   for (let key in obj) {
//     if (!obj.hasOwnProperty(key)) continue;
//     const val = obj[key];
//     if (typeof val === "string") results.push(val);
//     else if (typeof val === "object" && val !== null) {
//       results = results.concat(gatherStrings(val));
//     }
//   }
//   return results;
// }

function gatherStrings(obj) {
  let stringArr = [];
  for (let key in obj) {
    if (typeof obj[key] === "string") stringArr.push(obj[key]);
    if (typeof obj[key] === "object")
      stringArr.push(...gatherStrings(obj[key]));
  }
  return stringArr;
}

/** binarySearch: given a sorted array of numbers, and a value,
 * return the index of that value (or -1 if val is not present). */

// function binarySearch(arr, val) {
//   function search(left, right) {
//     if (left > right) return -1;
//     const mid = Math.floor((left + right) / 2);
//     if (arr[mid] === val) return mid;
//     if (arr[mid] > val) return search(left, mid - 1);
//     return search(mid + 1, right);
//   }
//   return search(0, arr.length - 1);
// }

function binarySearch(arr, val, left = 0, right = arr.length) {
  if (left > right) {
    return -1;
  }
  let middle = Math.floor((left + right) / 2);
  if (arr[middle] === val) {
    return middle;
  }
  if (arr[middle] > val) {
    return binarySearch(arr, val, left, middle - 1);
  }
  return binarySearch(arr, val, middle + 1, right);
}

module.exports = {
  product,
  longest,
  everyOther,
  isPalindrome,
  findIndex,
  revString,
  gatherStrings,
  binarySearch,
};
