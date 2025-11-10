/**
 * 04. 원시타입과 변경 불가능(immutable) - 실습 예제
 */

console.log("=== 1. 7가지 원시 타입 ===");

const num = 42; // number
const str = "hello"; // string
const bool = true; // boolean
const undef = undefined; // undefined
const nul = null; // null
const sym = Symbol("id"); // symbol
const bigInt = 9007199254740991n; // bigint

console.log(typeof num); // number
console.log(typeof str); // string
console.log(typeof bool); // boolean
console.log(typeof undef); // undefined
console.log(typeof nul); // object (버그지만 역사적 이유로 유지)
console.log(typeof sym); // symbol
console.log(typeof bigInt); // bigint

console.log("\n=== 2. 원시값의 불변성 ===");

let originalStr = "hello";
console.log("원본:", originalStr);

// 문자열을 변경하려고 시도
originalStr[0] = "H"; // ❌ 변경되지 않음
console.log("시도 후:", originalStr); // 여전히 'hello'

// 새로운 문자열 생성
let newStr = originalStr.toUpperCase();
console.log("원본:", originalStr); // 'hello' (변경 안됨)
console.log("새 문자열:", newStr); // 'HELLO' (새로운 값)

console.log("\n=== 3. 원시값의 복사 - 값의 복사 ===");

let a = 10;
let b = a; // a의 값을 복사

console.log("초기 상태:");
console.log("a =", a); // 10
console.log("b =", b); // 10

b = 20; // b만 변경

console.log("\nb = 20 할당 후:");
console.log("a =", a); // 10 (영향 없음)
console.log("b =", b); // 20

// a와 b는 완전히 독립적인 값

console.log("\n=== 4. 참조 타입의 복사 - 참조의 복사 ===");

let obj1 = { name: "Kim", age: 20 };
let obj2 = obj1; // 참조를 복사 (같은 객체를 가리킴)

console.log("초기 상태:");
console.log("obj1:", obj1); // { name: 'Kim', age: 20 }
console.log("obj2:", obj2); // { name: 'Kim', age: 20 }

obj2.age = 30; // obj2를 수정

console.log("\nobj2.age = 30 변경 후:");
console.log("obj1:", obj1); // { name: 'Kim', age: 30 } ← 같이 변경됨!
console.log("obj2:", obj2); // { name: 'Kim', age: 30 }

console.log("\n같은 객체를 참조:", obj1 === obj2); // true

console.log("\n=== 5. 객체의 얕은 복사 (Shallow Copy) ===");

let original = { name: "Kim", age: 20 };

// 방법 1: 전개 연산자
let copy1 = { ...original };

// 방법 2: Object.assign
let copy2 = Object.assign({}, original);

// 이제 독립적인 객체
copy1.age = 25;
copy2.age = 30;

console.log("original:", original); // { name: 'Kim', age: 20 }
console.log("copy1:", copy1); // { name: 'Kim', age: 25 }
console.log("copy2:", copy2); // { name: 'Kim', age: 30 }

console.log("\n=== 6. 중첩 객체의 문제 (얕은 복사의 한계) ===");

let user = {
  name: "Kim",
  address: {
    city: "Seoul",
    zipcode: "12345",
  },
};

let userCopy = { ...user }; // 얕은 복사

// 1단계 속성은 독립적
userCopy.name = "Lee";
console.log("user.name:", user.name); // 'Kim' ✅

// 하지만 중첩된 객체는 여전히 참조를 공유!
userCopy.address.city = "Busan";
console.log("user.address.city:", user.address.city); // 'Busan' ❌

console.log("\n해결: 깊은 복사 필요!");

console.log("\n=== 7. 깊은 복사 (Deep Copy) ===");

let original2 = {
  name: "Kim",
  address: { city: "Seoul" },
  hobbies: ["reading", "coding"],
};

// 방법 1: JSON 활용 (간단하지만 제한적)
let deepCopy1 = JSON.parse(JSON.stringify(original2));

deepCopy1.address.city = "Busan";
deepCopy1.hobbies.push("gaming");

console.log("original2.address.city:", original2.address.city); // 'Seoul' ✅
console.log("original2.hobbies:", original2.hobbies); // ['reading', 'coding'] ✅

// 방법 2: structuredClone (최신 JavaScript)
if (typeof structuredClone !== "undefined") {
  let deepCopy2 = structuredClone(original2);
  console.log("structuredClone 사용 가능!");
}

// 방법 3: 재귀 함수로 직접 구현
function deepCopy(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map((item) => deepCopy(item));

  const copy = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepCopy(obj[key]);
    }
  }
  return copy;
}

let deepCopy3 = deepCopy(original2);
console.log("커스텀 deepCopy:", deepCopy3);

console.log("\n=== 8. 배열의 불변성 유지 ===");

let numbers = [1, 2, 3];

// ❌ 원본 수정 (가변 메서드)
console.log("원본 배열:", numbers);

let pushResult = numbers.push(4); // 원본 변경
console.log("push 후:", numbers); // [1, 2, 3, 4]

// ✅ 불변성 유지 (새 배열 생성)
let original3 = [1, 2, 3];

let added = [...original3, 4]; // 추가
let removed = original3.filter((n) => n !== 2); // 제거
let updated = original3.map((n) => n * 2); // 수정

console.log("\n불변 메서드 사용:");
console.log("original3:", original3); // [1, 2, 3] (변경 안됨)
console.log("added:", added); // [1, 2, 3, 4]
console.log("removed:", removed); // [1, 3]
console.log("updated:", updated); // [2, 4, 6]

console.log("\n=== 9. const의 의미 ===");

// const는 "재할당 불가"를 의미할 뿐, "불변"을 의미하지 않음

const num1 = 10;
// num1 = 20;  // ❌ TypeError: Assignment to constant variable

const obj = { name: "Kim" };
obj.name = "Lee"; // ✅ 객체의 속성은 변경 가능
console.log("obj:", obj); // { name: 'Lee' }

// obj = { name: 'Park' };  // ❌ 재할당은 불가

const arr = [1, 2, 3];
arr.push(4); // ✅ 배열의 요소는 변경 가능
console.log("arr:", arr); // [1, 2, 3, 4]

// arr = [5, 6];  // ❌ 재할당은 불가

console.log("\n=== 10. React에서의 불변성 ===");

// React 상태 업데이트 시뮬레이션
console.log("React 상태 업데이트 예제:");

// ❌ 나쁜 예
let state1 = { count: 0, user: { name: "Kim" } };
state1.count = 1; // 직접 수정
console.log("직접 수정:", state1);
// React가 변경을 감지하지 못함!

// ✅ 좋은 예
let state2 = { count: 0, user: { name: "Kim" } };
let newState = { ...state2, count: state2.count + 1 }; // 새 객체 생성
console.log("불변 업데이트:", newState);
console.log("original:", state2);

// 중첩된 객체 업데이트
let state3 = { count: 0, user: { name: "Kim", age: 20 } };
let newState2 = {
  ...state3,
  user: { ...state3.user, age: 21 }, // 중첩 객체도 새로 생성
};
console.log("중첩 객체 업데이트:", newState2);

console.log("\n=== 11. 불변성 헬퍼 패턴 ===");

// 배열 요소 업데이트
const todos = [
  { id: 1, text: "공부하기", done: false },
  { id: 2, text: "운동하기", done: false },
  { id: 3, text: "쇼핑하기", done: false },
];

// id가 2인 todo를 완료 상태로 변경
const updatedTodos = todos.map((todo) =>
  todo.id === 2 ? { ...todo, done: true } : todo
);

console.log("원본:", todos);
console.log("업데이트:", updatedTodos);

console.log("\n=== 12. Object.freeze() - 완전한 불변 객체 ===");

const frozenObj = Object.freeze({ name: "Kim", age: 20 });

frozenObj.age = 30; // ❌ 변경 안됨 (strict mode에서는 에러)
console.log("frozenObj:", frozenObj); // { name: 'Kim', age: 20 }

// 하지만 중첩 객체는 여전히 변경 가능
const obj3 = Object.freeze({
  name: "Kim",
  address: { city: "Seoul" },
});

obj3.address.city = "Busan"; // ✅ 변경됨 (얕은 freeze)
console.log("obj3:", obj3);

// 완전한 불변을 위해서는 deepFreeze 필요
function deepFreeze(obj) {
  Object.freeze(obj);
  Object.values(obj).forEach((value) => {
    if (typeof value === "object" && value !== null) {
      deepFreeze(value);
    }
  });
  return obj;
}

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 결과를 예측해보세요:

let x = 10;
let y = x;
y = 20;

let a = { value: 10 };
let b = a;
b.value = 20;

console.log(x, y);  // ?
console.log(a.value, b.value);  // ?

정답: 
x = 10, y = 20 (원시값은 값이 복사됨)
a.value = 20, b.value = 20 (객체는 참조가 복사됨)
`);
