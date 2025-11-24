const formatValue = (
  value: string | number | boolean
): string | number | boolean => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};

const getLength = (value: string | any[]): number => {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  } else {
    return 0;
  }
};

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

const filterByRating = (
  arr: { title: string; rating: number }[]
): { title: string; rating: number }[] => {
  const newArray = arr.filter((item) => item.rating >= 4);
  return newArray;
};

const filterActiveUsers = (
  arr: { id: number; name: string; email: string; isActive: boolean }[]
): { id: number; name: string; email: string; isActive: boolean }[] => {
  const newArray = arr.filter((item) => item.isActive);
  return newArray;
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (obj: Book) => {
  const { title, author, publishedYear, isAvailable } = obj;
  console.log(
    `Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${
      isAvailable ? "Yes" : "No"
    }`
  );
};

const getUniqueValues = (
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] => {
  let uniqueArray: (string | number)[] = [];
  const inputArrays: (string | number)[] = [...arr1, ...arr2];

  for (let i = 0; i < inputArrays.length; i++) {
    const currentValue = inputArrays[i] as string | number;
    let isExits = false;

    for (let j = 0; j < uniqueArray.length; j++) {
      if (uniqueArray[j] === currentValue) {
        isExits = true;
        break;
      }
    }
    if (!isExits) {
      uniqueArray[uniqueArray.length] = currentValue;
    }
  }

  return uniqueArray;
};

const calculateTotalPrice = (
  arr: { name: string; price: number; quantity: number; discount?: number }[]
): number => {
  if (arr.length === 0) {
    return 0;
  }
  const total: number = arr.reduce((acc, item) => {
    if (item.discount) {
      const price = item.price * item.quantity;
      const discount = price * (item.discount / 100);
      const discountPrice = price - discount;
      return acc + discountPrice;
    } else {
      return acc + item.price * item.quantity;
    }
  }, 0);
  return total;
};
