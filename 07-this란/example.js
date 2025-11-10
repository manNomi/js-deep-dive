/**
 * 06. this란 - 실습 예제
 */

console.log("=== 1. 전역 컨텍스트의 this ===");

console.log("전역 this:", typeof this);
// 브라우저: window 객체
// Node.js: global 객체 (또는 모듈 스코프에서는 빈 객체)

function showGlobalThis() {
  console.log("함수 내부 this:", typeof this);
}

showGlobalThis();
// 비엄격 모드: 전역 객체
// 엄격 모드: undefined

console.log("\n=== 2. 함수 호출에서의 this ===");

function regularFunction() {
  console.log("일반 함수 this:", this);
  return this;
}

regularFunction(); // 전역 객체 (비엄격 모드)

// 엄격 모드에서는?
(function strictFunction() {
  "use strict";
  console.log("엄격 모드 this:", this); // undefined
})();

console.log("\n=== 3. 메서드 호출에서의 this ===");

const person = {
  name: "Kim",
  age: 30,
  greet: function () {
    console.log(`안녕하세요, ${this.name}입니다.`);
    console.log("this:", this);
  },
};

person.greet(); // this = person 객체

console.log("\n=== 4. this를 잃어버리는 경우 ===");

const anotherPerson = {
  name: "Lee",
  sayHello: function () {
    console.log(`Hello, I'm ${this.name}`);
  },
};

anotherPerson.sayHello(); // ✅ 'Hello, I'm Lee'

// 함수를 변수에 할당
const greetFunc = anotherPerson.sayHello;
greetFunc(); // ❌ "Hello, I'm undefined" (this를 잃어버림)

// 왜? greetFunc()는 일반 함수 호출이므로 this = 전역 객체

console.log("\n=== 5. 중첩된 객체에서의 this ===");

const company = {
  name: "Tech Corp",
  department: {
    name: "Engineering",
    showName: function () {
      console.log(this.name); // 어떤 name이 출력될까?
    },
  },
};

company.department.showName(); // 'Engineering'
// this = 메서드를 호출한 객체 (department)

console.log("\n=== 6. 생성자 함수에서의 this ===");

function User(name, age) {
  console.log("생성자 내부 this:", this);

  this.name = name;
  this.age = age;

  this.introduce = function () {
    console.log(`${this.name}, ${this.age}세`);
  };
}

const user1 = new User("Kim", 25); // this = 새로 생성되는 객체
user1.introduce();

const user2 = new User("Lee", 30);
user2.introduce();

// new 없이 호출하면?
// const user3 = User('Park', 28);  // ❌ this = 전역 객체 (위험!)

console.log("\n=== 7. 화살표 함수의 this (Lexical this) ===");

const team = {
  name: "Dev Team",
  members: ["Kim", "Lee", "Park"],

  // 일반 함수
  showMembersRegular: function () {
    console.log("팀:", this.name);

    this.members.forEach(function (member) {
      // 이 함수의 this는 무엇일까?
      console.log(`${member} - ${this.name}`); // undefined
      // forEach의 콜백은 일반 함수 호출이므로 this를 잃어버림
    });
  },

  // 화살표 함수로 해결
  showMembersArrow: function () {
    console.log("팀:", this.name);

    this.members.forEach((member) => {
      // 화살표 함수는 상위 스코프의 this 사용
      console.log(`${member} - ${this.name}`); // 'Dev Team'
    });
  },
};

console.log("일반 함수 사용:");
team.showMembersRegular();

console.log("\n화살표 함수 사용:");
team.showMembersArrow();

console.log("\n=== 8. 콜백 함수에서 this 잃어버리기 ===");

const counter = {
  count: 0,

  // ❌ 문제: setTimeout의 콜백에서 this를 잃어버림
  startWrong: function () {
    setTimeout(function () {
      this.count++; // this = 전역 객체
      console.log("Wrong count:", this.count);
    }, 100);
  },

  // ✅ 해결 1: 화살표 함수
  startArrow: function () {
    setTimeout(() => {
      this.count++; // 상위 스코프의 this 사용
      console.log("Arrow count:", this.count);
    }, 100);
  },

  // ✅ 해결 2: bind 사용
  startBind: function () {
    setTimeout(
      function () {
        this.count++;
        console.log("Bind count:", this.count);
      }.bind(this),
      100
    );
  },

  // ✅ 해결 3: this를 변수에 저장
  startThat: function () {
    const that = this; // this를 저장
    setTimeout(function () {
      that.count++;
      console.log("That count:", that.count);
    }, 100);
  },
};

setTimeout(() => {
  counter.startArrow();

  setTimeout(() => {
    counter.startBind();

    setTimeout(() => {
      counter.startThat();
    }, 200);
  }, 200);
}, 200);

console.log("\n=== 9. 화살표 함수는 this를 바인딩할 수 없음 ===");

const obj1 = {
  name: "Object 1",
  regularFunc: function () {
    console.log("Regular:", this.name);
  },
  arrowFunc: () => {
    console.log("Arrow:", this.name); // 상위 스코프의 this (전역)
  },
};

obj1.regularFunc(); // 'Object 1'
obj1.arrowFunc(); // undefined

// 다른 객체에서 호출해도
const obj2 = { name: "Object 2" };
obj1.regularFunc.call(obj2); // 'Object 2' (this 변경 가능)
obj1.arrowFunc.call(obj2); // undefined (this 변경 불가)

console.log("\n=== 10. 이벤트 핸들러에서의 this ===");

// 브라우저 환경 시뮬레이션
const button = {
  text: "Click me",

  // DOM 이벤트 핸들러에서는 this = 이벤트 타겟
  handleClickWrong: function () {
    // 실제 브라우저에서: this = button element
    console.log("Event target:", this);
  },

  // 화살표 함수로 해결
  handleClickArrow: () => {
    console.log("Button text:", this.text); // 상위 스코프의 this
  },
};

console.log("(이벤트 핸들러 예제는 브라우저에서 확인하세요)");

console.log("\n=== 11. React 클래스 컴포넌트 시뮬레이션 ===");

class Counter {
  constructor() {
    this.count = 0;

    // 방법 1: 생성자에서 바인딩
    this.increment = this.increment.bind(this);
  }

  increment() {
    this.count++;
    console.log("Count:", this.count);
  }

  // 방법 2: 화살표 함수 사용 (클래스 필드)
  incrementArrow = () => {
    this.count++;
    console.log("Count (arrow):", this.count);
  };

  simulateClick() {
    // 이벤트 핸들러는 일반 함수 호출처럼 동작
    const handler = this.increment;
    handler(); // this를 잃어버릴 수 있음
  }
}

const myCounter = new Counter();
myCounter.increment(); // ✅ 정상 작동
myCounter.incrementArrow(); // ✅ 정상 작동

// 콜백으로 전달할 때
setTimeout(myCounter.increment, 100); // ✅ 바인딩되어 있어 정상 작동

console.log("\n=== 12. 체이닝에서의 this ===");

const calculator = {
  value: 0,

  add: function (num) {
    this.value += num;
    return this; // this를 반환하여 체이닝 가능
  },

  subtract: function (num) {
    this.value -= num;
    return this;
  },

  multiply: function (num) {
    this.value *= num;
    return this;
  },

  getValue: function () {
    return this.value;
  },
};

const result = calculator.add(10).multiply(2).subtract(5).getValue();

console.log("체이닝 결과:", result); // (10 * 2) - 5 = 15

console.log("\n=== 13. this를 명시적으로 설정하기 (미리보기) ===");

function introduce(greeting, punctuation) {
  console.log(`${greeting}, I'm ${this.name}${punctuation}`);
}

const person1 = { name: "Kim" };
const person2 = { name: "Lee" };

// call: 즉시 실행
introduce.call(person1, "Hello", "!"); // "Hello, I'm Kim!"
introduce.call(person2, "Hi", "."); // "Hi, I'm Lee."

// apply: 인자를 배열로
introduce.apply(person1, ["Hello", "!"]);

// bind: 새 함수 반환
const kimIntroduce = introduce.bind(person1);
kimIntroduce("Hey", "~"); // "Hey, I'm Kim~"

console.log("(자세한 내용은 07-this-binding에서 학습합니다)");

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드에서 this의 값을 예측해보세요:

const obj = {
  name: 'Object',
  outer: function() {
    console.log(this.name);  // ?
    
    const inner = function() {
      console.log(this.name);  // ?
    };
    
    inner();
  }
};

obj.outer();

정답:
첫 번째: 'Object' (메서드 호출)
두 번째: undefined (일반 함수 호출, this = 전역 객체)
`);
