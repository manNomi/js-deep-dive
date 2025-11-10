/**
 * 08. 화살표 함수와 일반 함수 - 실습 예제
 */

console.log("=== 1. 문법 비교 ===");

// 일반 함수 표현식
const add1 = function (a, b) {
  return a + b;
};

// 화살표 함수 (완전한 형태)
const add2 = (a, b) => {
  return a + b;
};

// 화살표 함수 (암시적 반환)
const add3 = (a, b) => a + b;

// 매개변수가 하나일 때 괄호 생략 가능
const double = (x) => x * 2;

// 매개변수가 없을 때
const greet = () => "Hello!";

console.log("add1(2, 3):", add1(2, 3));
console.log("add2(2, 3):", add2(2, 3));
console.log("add3(2, 3):", add3(2, 3));
console.log("double(5):", double(5));
console.log("greet():", greet());

console.log("\n=== 2. 객체 반환 시 주의사항 ===");

// ❌ 문법 오류 (블록으로 인식)
// const makeObject = () => { name: 'Kim' };

// ✅ 괄호로 감싸기
const makeObject = () => ({ name: "Kim", age: 30 });

console.log("makeObject():", makeObject());

console.log("\n=== 3. this 바인딩 차이 ===");

const user = {
  name: "Kim",

  // 일반 함수: this = 호출한 객체
  regularMethod: function () {
    console.log("Regular:", this.name);
  },

  // 화살표 함수: this = 상위 스코프 (전역)
  arrowMethod: () => {
    console.log("Arrow:", this?.name || "undefined");
  },
};

user.regularMethod(); // 'Kim'
user.arrowMethod(); // undefined

console.log("\n=== 4. 콜백에서의 this ===");

const team = {
  name: "Dev Team",
  members: ["Kim", "Lee", "Park"],

  // ❌ 일반 함수: this 손실
  showMembersWrong: function () {
    this.members.forEach(function (member) {
      console.log(`${member} of ${this?.name || "undefined"}`);
    });
  },

  // ✅ 화살표 함수: this 유지
  showMembersRight: function () {
    this.members.forEach((member) => {
      console.log(`${member} of ${this.name}`);
    });
  },
};

console.log("일반 함수 콜백:");
team.showMembersWrong();

console.log("\n화살표 함수 콜백:");
team.showMembersRight();

console.log("\n=== 5. arguments 객체 ===");

// 일반 함수: arguments 사용 가능
function regularSum() {
  console.log("arguments:", arguments);
  return Array.from(arguments).reduce((a, b) => a + b, 0);
}

console.log("regularSum(1, 2, 3):", regularSum(1, 2, 3));

// 화살표 함수: arguments 없음
const arrowSum = () => {
  // console.log(arguments);  // ❌ ReferenceError
  console.log("화살표 함수에는 arguments가 없습니다");
};

arrowSum();

// 화살표 함수에서 가변 인자는 rest 파라미터 사용
const arrowSum2 = (...args) => {
  console.log("rest params:", args);
  return args.reduce((a, b) => a + b, 0);
};

console.log("arrowSum2(1, 2, 3):", arrowSum2(1, 2, 3));

console.log("\n=== 6. 생성자 함수 ===");

// 일반 함수: new로 호출 가능
function RegularConstructor(name) {
  this.name = name;
}

const obj1 = new RegularConstructor("Kim");
console.log("RegularConstructor:", obj1);

// 화살표 함수: new로 호출 불가
const ArrowConstructor = (name) => {
  this.name = name;
};

try {
  const obj2 = new ArrowConstructor("Lee");
} catch (error) {
  console.log("Arrow function error:", error.message);
}

console.log("\n=== 7. prototype 속성 ===");

function regularFunc() {}
const arrowFunc = () => {};

console.log("Regular prototype:", regularFunc.prototype); // {}
console.log("Arrow prototype:", arrowFunc.prototype); // undefined

console.log("\n=== 8. 메서드 정의 비교 ===");

const calculator = {
  value: 0,

  // ✅ 메서드 단축 구문 (권장)
  add(n) {
    this.value += n;
    return this;
  },

  // ✅ 일반 함수
  subtract: function (n) {
    this.value -= n;
    return this;
  },

  // ❌ 화살표 함수 (메서드로는 비권장)
  multiply: (n) => {
    // this가 calculator를 가리키지 않음
    console.log("Arrow method this:", this);
    return calculator; // 직접 참조해야 함
  },

  getValue() {
    return this.value;
  },
};

calculator.add(10).subtract(3);
console.log("Value:", calculator.getValue()); // 7

console.log("\n=== 9. 중첩된 함수에서의 this ===");

const obj = {
  name: "Object",

  regularOuter: function () {
    console.log("Outer this:", this.name);

    // 일반 함수: this 손실
    function innerRegular() {
      console.log("Inner regular this:", this?.name || "undefined");
    }

    // 화살표 함수: this 유지
    const innerArrow = () => {
      console.log("Inner arrow this:", this.name);
    };

    innerRegular();
    innerArrow();
  },
};

obj.regularOuter();

console.log("\n=== 10. call, apply, bind의 효과 ===");

const person1 = { name: "Kim" };
const person2 = { name: "Lee" };

function regularFunc() {
  console.log("Regular:", this.name);
}

const arrowFunc = () => {
  console.log("Arrow:", this?.name || "undefined");
};

// 일반 함수: this 변경 가능
regularFunc.call(person1); // 'Kim'
regularFunc.call(person2); // 'Lee'

// 화살표 함수: this 변경 불가
arrowFunc.call(person1); // undefined
arrowFunc.call(person2); // undefined

console.log("\n=== 11. 실용적인 사용 예제 ===");

// 배열 메서드와 화살표 함수
const numbers = [1, 2, 3, 4, 5];

// map
const doubled = numbers.map((n) => n * 2);
console.log("doubled:", doubled);

// filter
const evens = numbers.filter((n) => n % 2 === 0);
console.log("evens:", evens);

// reduce
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("sum:", sum);

// 메서드 체이닝
const result = numbers
  .filter((n) => n > 2)
  .map((n) => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log("chaining result:", result); // (3+4+5)*2 = 24

console.log("\n=== 12. 타이머와 화살표 함수 ===");

const timer = {
  seconds: 0,

  // ❌ 일반 함수: this 손실
  startWrong: function () {
    setInterval(function () {
      this.seconds++; // this = 전역
      console.log("Wrong:", this.seconds);
    }, 1000);
  },

  // ✅ 화살표 함수: this 유지
  startRight: function () {
    setInterval(() => {
      this.seconds++; // this = timer
      console.log("Right:", this.seconds);
    }, 1000);
  },
};

// timer.startRight();  // 실행하려면 주석 해제

console.log("\n=== 13. React 클래스 컴포넌트 시뮬레이션 ===");

class Button {
  constructor(label) {
    this.label = label;
    this.clickCount = 0;
  }

  // ❌ 일반 메서드: 이벤트 핸들러로 사용 시 this 손실
  handleClickWrong() {
    this.clickCount++;
    console.log(`${this.label}: ${this.clickCount}`);
  }

  // ✅ 화살표 함수: this 자동 바인딩
  handleClickRight = () => {
    this.clickCount++;
    console.log(`${this.label}: ${this.clickCount}`);
  };

  // 이벤트 등록 시뮬레이션
  onClick(handler) {
    handler(); // 일반 함수 호출
  }
}

const btn = new Button("Submit");

// 일반 메서드는 bind 필요
btn.onClick(btn.handleClickWrong.bind(btn)); // ✅

// 화살표 함수는 bind 불필요
btn.onClick(btn.handleClickRight); // ✅

console.log("\n=== 14. 함수 컴포넌트 패턴 (시뮬레이션) ===");

function Component(props) {
  // 이벤트 핸들러를 화살표 함수로 정의
  const handleClick = () => {
    console.log("Clicked:", props.name);
  };

  const handleSubmit = (event) => {
    console.log("Submitted:", props.name);
  };

  return {
    onClick: handleClick,
    onSubmit: handleSubmit,
  };
}

const component = Component({ name: "MyComponent" });
component.onClick();
component.onSubmit();

console.log("\n=== 15. 언제 무엇을 사용할까? ===");

console.log(`
화살표 함수 사용 ✅:
- 배열 메서드 (map, filter, reduce)
- 콜백 함수
- this를 상위 스코프에서 가져와야 할 때
- 간단한 유틸리티 함수

일반 함수 사용 ✅:
- 객체 메서드
- 생성자 함수
- arguments가 필요한 경우
- 프로토타입 메서드
`);

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 출력을 예측해보세요:

const obj = {
  value: 100,
  
  regularFunc: function() {
    setTimeout(function() {
      console.log(this.value);
    }, 0);
  },
  
  arrowFunc: function() {
    setTimeout(() => {
      console.log(this.value);
    }, 0);
  }
};

obj.regularFunc();  // ?
obj.arrowFunc();    // ?

정답:
undefined (일반 함수: this 손실)
100 (화살표 함수: this 유지)
`);
