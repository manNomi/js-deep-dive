/**
 * 10. 호이스팅 - 실습 예제
 */

console.log("=== 1. var 호이스팅 기본 ===");

console.log(name); // undefined (에러 아님!)
var name = "Kim";
console.log(name); // 'Kim'

// 실제로는 이렇게 동작:
// var name;           // 선언이 끌어올려짐
// console.log(name);  // undefined
// name = 'Kim';       // 할당은 원래 위치

console.log("\n=== 2. let/const 호이스팅과 TDZ ===");

// let과 const도 호이스팅되지만 TDZ에 걸림
// console.log(age);  // ❌ ReferenceError: Cannot access before initialization
let age = 25;
console.log(age); // 25

// const도 마찬가지
// console.log(city);  // ❌ ReferenceError
const city = "Seoul";
console.log(city); // 'Seoul'

console.log("\n=== 3. TDZ (Temporal Dead Zone) 상세 ===");

{
  // TDZ 시작
  // console.log(x);  // ❌ ReferenceError
  // console.log(y);  // ❌ ReferenceError

  let x = 10; // x의 TDZ 끝
  console.log(x); // ✅ 10

  const y = 20; // y의 TDZ 끝
  console.log(y); // ✅ 20
}

console.log("TDZ는 선언 전까지 변수에 접근할 수 없는 구간입니다");

console.log("\n=== 4. 함수 선언문 호이스팅 ===");

// 함수 선언문: 전체가 호이스팅됨
sayHello(); // ✅ 'Hello!' (정상 동작)

function sayHello() {
  console.log("Hello!");
}

// 함수 전체가 끌어올려져서 선언 전에도 호출 가능

console.log("\n=== 5. 함수 표현식 호이스팅 ===");

// 함수 표현식: 변수만 호이스팅됨
console.log(typeof sayHi); // undefined

// sayHi();  // ❌ TypeError: sayHi is not a function

var sayHi = function () {
  console.log("Hi!");
};

sayHi(); // ✅ 'Hi!'

// 화살표 함수도 마찬가지
// greet();  // ❌ TypeError

const greet = () => {
  console.log("Greetings!");
};

greet(); // ✅

console.log("\n=== 6. 함수 vs 변수 호이스팅 우선순위 ===");

console.log(typeof foo); // 'function' (함수가 우선)

var foo = "I am variable";

function foo() {
  return "I am function";
}

console.log(typeof foo); // 'string' (실행 단계에서 재할당)

/*
호이스팅 과정:
1. 함수 선언: foo = <function>
2. 변수 선언: foo가 이미 있으므로 무시
3. 실행: foo = 'I am variable'
*/

console.log("\n=== 7. 함수 내부의 호이스팅 ===");

function example() {
  console.log("=== 함수 스코프 내 호이스팅 ===");

  // var: undefined로 초기화
  console.log("varVariable:", varVariable); // undefined

  // let: TDZ
  // console.log('letVariable:', letVariable);  // ReferenceError

  // 함수 선언문: 전체 호이스팅
  console.log("innerFunc:", typeof innerFunc); // 'function'

  var varVariable = "var value";
  let letVariable = "let value";

  function innerFunc() {
    return "inner function";
  }

  console.log("할당 후:", varVariable, letVariable);
}

example();

console.log("\n=== 8. 블록 스코프와 호이스팅 ===");

{
  // var는 블록 스코프 무시 (함수 스코프)
  console.log("blockVar:", blockVar); // undefined
  var blockVar = "block var";
}

console.log("outside block:", blockVar); // 'block var' (접근 가능)

{
  // let/const는 블록 스코프
  // console.log('blockLet:', blockLet);  // ReferenceError
  let blockLet = "block let";
  console.log("inside block:", blockLet);
}

// console.log('outside block:', blockLet);  // ReferenceError

console.log("\n=== 9. 반복문에서의 호이스팅 ===");

// var: 함수 스코프
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var i:", i); // 3, 3, 3
  }, 100);
}

setTimeout(() => {
  console.log("outside loop var i:", typeof i); // 'number' (접근 가능)

  // let: 블록 스코프
  for (let j = 0; j < 3; j++) {
    setTimeout(() => {
      console.log("let j:", j); // 0, 1, 2
    }, 200);
  }

  setTimeout(() => {
    // console.log('outside loop let j:', j);  // ReferenceError
    console.log("let은 블록 밖에서 접근 불가");
  }, 300);
}, 150);

console.log("\n=== 10. 클래스 호이스팅 ===");

// 클래스도 호이스팅되지만 TDZ 적용
// const p = new Person('Kim');  // ❌ ReferenceError

class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
}

const p = new Person("Kim");
p.greet(); // ✅

console.log("\n=== 11. 함수 선언문 중복 ===");

// 함수 선언문이 여러 개면 마지막 것이 적용됨
function duplicate() {
  return "first";
}

function duplicate() {
  return "second";
}

function duplicate() {
  return "third";
}

console.log("duplicate():", duplicate()); // 'third'

console.log("\n=== 12. 스코프별 호이스팅 ===");

var global = "global";

function outer() {
  console.log("outer - global:", global); // 'global'
  console.log("outer - outerVar:", typeof outerVar); // undefined

  var outerVar = "outer";

  function inner() {
    console.log("inner - outerVar:", outerVar); // 'outer'
    console.log("inner - innerVar:", typeof innerVar); // undefined

    var innerVar = "inner";
    console.log("inner - innerVar:", innerVar); // 'inner'
  }

  inner();
}

outer();

console.log("\n=== 13. 실무 팁: 호이스팅 방지 ===");

// ✅ 변수는 사용 전에 선언
function goodPractice() {
  const name = "Kim";
  const age = 30;

  console.log(name, age); // 명확함
}

// ❌ 호이스팅에 의존하는 코드 (비권장)
function badPractice() {
  console.log(name); // undefined - 혼란스러움
  var name = "Kim";
}

goodPractice();
badPractice();

console.log("\n=== 14. React 컴포넌트에서의 호이스팅 ===");

// ✅ 함수 선언문 - 호이스팅 활용 가능
function Component() {
  // 헬퍼 함수를 나중에 정의해도 됨
  const result = helperFunction();

  function helperFunction() {
    return "helper";
  }

  return result;
}

console.log("Component():", Component());

// ❌ 함수 표현식 - 순서 중요
function Component2() {
  // const result = helperFunction();  // ❌ ReferenceError

  const helperFunction = () => {
    return "helper";
  };

  const result = helperFunction(); // ✅ 선언 후 사용
  return result;
}

console.log("Component2():", Component2());

console.log("\n=== 15. typeof 연산자와 호이스팅 ===");

// typeof는 ReferenceError를 방지
console.log("typeof undeclaredVar:", typeof undeclaredVar); // 'undefined'

// 하지만 TDZ에서는 ReferenceError 발생
// console.log('typeof inTDZ:', typeof inTDZ);  // ReferenceError
let inTDZ = 10;

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 출력을 예측해보세요:

var x = 1;

function test() {
  console.log(x);  // ?
  var x = 2;
  console.log(x);  // ?
}

test();

정답:
undefined (지역 변수 x가 호이스팅되어 전역 x를 가림)
2

이유:
function test() {
  var x;  // 호이스팅
  console.log(x);  // undefined
  x = 2;
  console.log(x);  // 2
}
`);
