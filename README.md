## What are some differences between interfaces and types in TypeScript?

| Interfaces | Types     | 
| :-------- | :------- |
| `Interface অন্য interface extend করতে পারে।` | `একই নামে একাধিক টাইপ declare করা যাবে না, এটি error দেবে।` |
| `অবজেক্ট বা ক্লাস এর shape define করতে  interface ব্যবহার করা হয়।` | `Union, intersection, tuple বা complex টাইপ এর জন্য type ব্যবহার করা হয়।` |
| `Interface: পরে reopen বা extend করা যায়।` | `Type একবার declare করলে পরিবর্তন করা যায় না।` |




## What is the use of the keyof keyword in TypeScript?
keyof হলো TypeScript এর একটি টাইপ অপারেটর, যা একটি অবজেক্ট টাইপ এর সব প্রপার্টির কী এর union type তৈরি করে। keyof আমাদের অবজেক্ট টাইপ এর সব property নাম এর type দেয়।

type Car = {

  name: string;

  age: number;

  model: string;
  
};

type CarKeys = keyof Car;

const carName: CarKeys = "name";