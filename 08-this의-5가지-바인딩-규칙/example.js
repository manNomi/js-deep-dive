/**
 * 07. this의 5가지 바인딩 규칙 - 실습 예제
 */

console.log("=== 1. 기본 바인딩 (Default Binding) ===");

function showThis() {
  console.log("기본 바인딩 this:", this);
}

showThis(); // 전역 객체 (비엄격 모드) 또는 undefined (엄격 모드)

// 엄격 모드
(function () {
  "use strict";
  function strictThis() {
    console.log("엄격 모드 this:", this); // undefined
  }
  strictThis();
})();

console.log("\n=== 2. 암시적 바인딩 (Implicit Binding) ===");

const person = {
  name: "Kim",
  age: 30,
  introduce: function () {
    console.log(`${this.name}, ${this.age}세`);
  },
};

person.introduce(); // this = person

// 암시적 바인딩의 함정
console.log("\n암시적 바인딩 손실:");

const introduce = person.introduce;
// introduce();  // ❌ this를 잃어버림 (기본 바인딩으로 전환)

// 콜백으로 전달할 때도 마찬가지
function executeCallback(callback) {
  callback(); // 일반 함수 호출 → 기본 바인딩
}

executeCallback(person.introduce); // ❌ this 손실

console.log("\n=== 3. 명시적 바인딩: call() ===");

function greet(greeting, punctuation) {
  console.log(`${greeting}, I'm ${this.name}${punctuation}`);
}

const user1 = { name: "Kim" };
const user2 = { name: "Lee" };

// call: 즉시 실행, 인자를 개별적으로 전달
greet.call(user1, "Hello", "!"); // "Hello, I'm Kim!"
greet.call(user2, "Hi", "."); // "Hi, I'm Lee."

console.log("\n=== 4. 명시적 바인딩: apply() ===");

function introduce(greeting, job, hobby) {
  console.log(
    `${greeting}! I'm ${this.name}. I'm a ${job} and I like ${hobby}.`
  );
}

const person2 = { name: "Park" };

// apply: 즉시 실행, 인자를 배열로 전달
introduce.apply(person2, ["Hey", "developer", "coding"]);

// call vs apply 비교
console.log("\ncall vs apply:");
const args = ["Hello", "designer", "drawing"];

greet.call(person2, args[0], args[2]); // 인자 하나씩
introduce.apply(person2, args); // 배열로 전달

console.log("\n=== 5. 명시적 바인딩: bind() ===");

const user3 = { name: "Choi" };

// bind: 새로운 함수 반환 (즉시 실행하지 않음)
const greetChoi = greet.bind(user3);

greetChoi("Hello", "!"); // "Hello, I'm Choi!"
greetChoi("Hi", "~"); // "Hi, I'm Choi~"

// 한 번 바인딩되면 변경 불가
greetChoi.call(user1, "Hey", "."); // 여전히 "Hey, I'm Choi."

console.log("\n=== 6. bind()로 부분 적용 함수 만들기 ===");

function multiply(a, b) {
  return a * b;
}

// 첫 번째 인자를 2로 고정
const double = multiply.bind(null, 2);
console.log("double(5):", double(5)); // 10
console.log("double(10):", double(10)); // 20

// 첫 번째 인자를 3으로 고정
const triple = multiply.bind(null, 3);
console.log("triple(5):", triple(5)); // 15

console.log("\n=== 7. new 바인딩 ===");

function Person(name, age) {
  console.log("생성자 내부 this:", this);

  this.name = name;
  this.age = age;

  this.introduce = function () {
    console.log(`${this.name}, ${this.age}세`);
  };
}

const person3 = new Person("Jung", 28);
person3.introduce(); // this = 새로 생성된 객체

console.log("\n=== 8. 바인딩 우선순위: new > 명시적 ===");

function Test(value) {
  this.value = value;
}

const obj = {};

// bind로 obj에 바인딩
const BoundTest = Test.bind(obj);
BoundTest(1);
console.log("obj.value:", obj.value); // 1

// new로 호출 (new가 우선)
const instance = new BoundTest(2);
console.log("instance.value:", instance.value); // 2
console.log("obj.value:", obj.value); // 1 (변경되지 않음)

console.log("\n=== 9. 바인딩 우선순위: 명시적 > 암시적 ===");

function showName() {
  console.log(this.name);
}

const obj1 = {
  name: "Object 1",
  showName: showName,
};

const obj2 = {
  name: "Object 2",
};

// 암시적 바인딩
obj1.showName(); // 'Object 1'

// 명시적 바인딩이 우선
obj1.showName.call(obj2); // 'Object 2'

console.log("\n=== 10. 화살표 함수의 this (렉시컬 바인딩) ===");

const team = {
  name: "Dev Team",
  members: ["Kim", "Lee", "Park"],

  showMembersRegular: function () {
    this.members.forEach(function (member) {
      // 콜백 내부: this를 잃어버림
      console.log(`${member} of ${this?.name || "undefined"}`);
    });
  },

  showMembersArrow: function () {
    this.members.forEach((member) => {
      // 화살표 함수: 상위 스코프의 this 사용
      console.log(`${member} of ${this.name}`);
    });
  },

  showMembersBind: function () {
    this.members.forEach(
      function (member) {
        console.log(`${member} of ${this.name}`);
      }.bind(this)
    ); // bind로 명시적 바인딩
  },
};

console.log("일반 함수 (문제):");
team.showMembersRegular();

console.log("\n화살표 함수 (해결):");
team.showMembersArrow();

console.log("\nbind 사용 (해결):");
team.showMembersBind();

console.log("\n=== 11. 화살표 함수는 this를 바인딩할 수 없음 ===");

const obj3 = {
  name: "Object 3",
  arrowFunc: () => {
    console.log("Arrow this:", this?.name || "undefined");
  },
};

obj3.arrowFunc(); // this = 전역 (화살표 함수는 obj를 무시)

const obj4 = { name: "Object 4" };
obj3.arrowFunc.call(obj4); // 여전히 전역 this (변경 불가)

console.log("\n=== 12. 실무 패턴: 배열 메서드 활용 ===");

// Math.max에 배열 전달
const numbers = [5, 2, 8, 1, 9, 3];

// apply 사용
const max1 = Math.max.apply(null, numbers);
console.log("Max (apply):", max1); // 9

// 전개 연산자 (최신 방식)
const max2 = Math.max(...numbers);
console.log("Max (spread):", max2); // 9

console.log("\n=== 13. 실무 패턴: 메서드 빌리기 ===");

// 유사 배열 객체
const arrayLike = {
  0: "a",
  1: "b",
  2: "c",
  length: 3,
};

console.log("유사 배열:", arrayLike);
console.log("Array인가?", Array.isArray(arrayLike)); // false

// 배열 메서드 빌려쓰기
const realArray = Array.prototype.slice.call(arrayLike);
console.log("진짜 배열:", realArray); // ['a', 'b', 'c']
console.log("Array인가?", Array.isArray(realArray)); // true

// Array.from (최신 방식)
const realArray2 = Array.from(arrayLike);
console.log("Array.from:", realArray2);

console.log("\n=== 14. 실무 패턴: arguments 객체 ===");

function sum() {
  // arguments는 유사 배열
  console.log("arguments:", arguments);
  console.log("Array인가?", Array.isArray(arguments)); // false

  // 배열 메서드를 빌려서 사용
  const args = Array.prototype.slice.call(arguments);

  return args.reduce((total, num) => total + num, 0);
}

console.log("sum(1, 2, 3, 4):", sum(1, 2, 3, 4)); // 10

console.log("\n=== 15. React 이벤트 핸들러 패턴 ===");

// React 클래스 컴포넌트 시뮬레이션
class Button {
  constructor(label) {
    this.label = label;
    this.clickCount = 0;

    // 방법 1: 생성자에서 bind
    this.handleClick1 = this.handleClick1.bind(this);
  }

  // 일반 메서드
  handleClick1() {
    this.clickCount++;
    console.log(`${this.label} clicked ${this.clickCount} times`);
  }

  // 방법 2: 화살표 함수 (클래스 필드)
  handleClick2 = () => {
    this.clickCount++;
    console.log(`${this.label} clicked ${this.clickCount} times (arrow)`);
  };

  // 이벤트 등록 시뮬레이션
  addEventListener(handler) {
    // 실제로는 이벤트 시스템이 호출
    handler(); // 일반 함수 호출 → this 손실 가능
  }
}

const button = new Button("Submit");

// 방법 1: bind 사용
button.addEventListener(button.handleClick1); // ✅ 동작

// 방법 2: 화살표 함수
button.addEventListener(button.handleClick2); // ✅ 동작

// 방법 3: inline bind
button.addEventListener(button.handleClick1.bind(button)); // ✅ 동작

console.log("\n=== 16. call/apply로 상속 구현 ===");

function Animal(name) {
  this.name = name;
}

function Dog(name, breed) {
  // Animal 생성자를 빌려서 실행
  Animal.call(this, name); // this = Dog 인스턴스
  this.breed = breed;
}

const dog = new Dog("Max", "Retriever");
console.log("Dog:", dog); // { name: 'Max', breed: 'Retriever' }

console.log("\n=== 17. bind로 부분 적용 - 실용 예제 ===");

function log(level, message) {
  console.log(`[${level}] ${message}`);
}

// 로그 레벨을 고정한 함수 생성
const error = log.bind(null, "ERROR");
const warn = log.bind(null, "WARN");
const info = log.bind(null, "INFO");

error("Something went wrong!");
warn("This is a warning");
info("Just for your information");

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 출력을 예측해보세요:

function test() {
  console.log(this.value);
}

const obj = {
  value: 42,
  test: test
};

const boundTest = test.bind({ value: 100 });

obj.test();           // ?
boundTest();          // ?
boundTest.call(obj);  // ?

정답:
42 (암시적 바인딩)
100 (명시적 바인딩 - bind)
100 (bind가 우선, call이 적용되지 않음)
`);
