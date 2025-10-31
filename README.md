# JavaScript Set Methods

`Set` is a **collection object** in JavaScript that stores **unique values**. It works like an array but **does not allow duplicate elements**.

---

## 1. Creating a Set
```js
// Empty Set
const mySet = new Set();

// Creating Set from an Array
const numSet = new Set([1, 2, 3, 3]);
console.log(numSet); // Set {1, 2, 3}

// add(value)
mySet.add(1);
mySet.add(2);
mySet.add(1); // duplicate, will not be added
console.log(mySet); // Set {1, 2}

// delete(value)
// Removes a specific element from the Set.
mySet.delete(2);
console.log(mySet); // Set {1}

// has(value)
// Checks if an element exists in the Set. Returns true or false.
console.log(mySet.has(1)); // true
console.log(mySet.has(2)); // false

// size
// Returns the total number of elements in the Set.
const anotherSet = new Set([1, 2, 3]);
console.log(anotherSet.size); // 3

