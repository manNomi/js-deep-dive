/**
 * 12. 렉시컬 스코프 - 실습 예제
 */

console.log("=== 1. 렉시컬 스코프 vs 동적 스코프 ===");

const x = 1;

function foo() {
  console.log(x); // 어떤 x를 참조할까?
}

function bar() {
  const x = 10;
  foo(); // foo를 bar에서 호출
}

console.log("렉시컬 스코프 (JavaScript):");
bar(); // 1 (foo가 정의된 위치의 x)

console.log(`
만약 동적 스코프였다면: 10 (foo가 호출된 위치의 x)
하지만 JavaScript는 렉시컬 스코프를 사용하므로: 1
`);

console.log("\n=== 2. 함수가 정의된 위치가 중요 ===");

const globalVar = "global";

function outer() {
  const outerVar = "outer";

  // inner는 여기서 정의됨
  function inner() {
    console.log("inner can access:", outerVar); // ✅ 접근 가능
  }

  return inner;
}

const innerFunc = outer(); // outer 실행 완료
innerFunc(); // outer의 outerVar에 여전히 접근 가능!

// 왜? inner가 정의된 곳의 렉시컬 환경을 기억하기 때문 (클로저)

console.log("\n=== 3. 클로저의 핵심: 렉시컬 스코프 ===");

function makeCounter(name) {
  let count = 0;

  // 이 함수는 makeCounter의 렉시컬 환경을 기억
  return function () {
    count++;
    console.log(`${name} counter: ${count}`);
    return count;
  };
}

const counter1 = makeCounter("Counter1");
const counter2 = makeCounter("Counter2");

counter1(); // Counter1 counter: 1
counter1(); // Counter1 counter: 2
counter2(); // Counter2 counter: 1
counter1(); // Counter1 counter: 3

// 각 카운터는 독립적인 렉시컬 환경을 가짐

console.log("\n=== 4. 렉시컬 환경의 구조 ===");

function demonstrate() {
  const localVar = "local";

  function inner() {
    console.log(localVar);
  }

  /*
  inner의 렉시컬 환경:
  {
    EnvironmentRecord: {
      // inner의 변수들
    },
    OuterEnvironmentReference: demonstrate의 렉시컬 환경
  }
  
  demonstrate의 렉시컬 환경:
  {
    EnvironmentRecord: {
      localVar: 'local',
      inner: <function>
    },
    OuterEnvironmentReference: 전역 렉시컬 환경
  }
  */

  inner();
}

demonstrate();

console.log("\n=== 5. 중첩 클로저 ===");

function outer() {
  const outerVar = "outer";

  return function middle() {
    const middleVar = "middle";

    return function inner() {
      console.log("inner can access:");
      console.log("  outerVar:", outerVar); // outer의 렉시컬 환경
      console.log("  middleVar:", middleVar); // middle의 렉시컬 환경
    };
  };
}

const middleFunc = outer();
const innerFunc = middleFunc();
innerFunc();

// inner는 middle과 outer의 렉시컬 환경 모두 참조

console.log("\n=== 6. 반복문과 렉시컬 스코프 ===");

// ❌ var: 함수 스코프 (렉시컬 환경 하나만 생성)
console.log("var 사용:");
const functions1 = [];

for (var i = 0; i < 3; i++) {
  functions1.push(function () {
    console.log("var i:", i);
  });
}

functions1.forEach((f) => f()); // 3, 3, 3 (모두 같은 i 참조)

// ✅ let: 블록 스코프 (반복마다 새로운 렉시컬 환경)
console.log("\nlet 사용:");
const functions2 = [];

for (let j = 0; j < 3; j++) {
  functions2.push(function () {
    console.log("let j:", j);
  });
}

functions2.forEach((f) => f()); // 0, 1, 2 (각자 다른 j 참조)

console.log("\n=== 7. 즉시 실행 함수로 렉시컬 환경 생성 ===");

// var를 사용하면서 let처럼 동작시키기
const functions3 = [];

for (var k = 0; k < 3; k++) {
  // IIFE로 새로운 렉시컬 환경 생성
  (function (captured) {
    functions3.push(function () {
      console.log("captured k:", captured);
    });
  })(k);
}

functions3.forEach((f) => f()); // 0, 1, 2

console.log("\n=== 8. 함수가 반환되어도 렉시컬 환경 유지 ===");

function createAdder(x) {
  // x는 createAdder의 렉시컬 환경에 저장
  return function (y) {
    return x + y; // 외부 함수의 x 접근 (클로저)
  };
}

const add5 = createAdder(5);
const add10 = createAdder(10);

console.log("add5(3):", add5(3)); // 8 (5 + 3)
console.log("add10(3):", add10(3)); // 13 (10 + 3)

// 각 함수는 자신만의 렉시컬 환경을 기억

console.log("\n=== 9. 모듈 패턴과 렉시컬 스코프 ===");

const calculator = (function () {
  // private 변수 (렉시컬 환경에 저장)
  let result = 0;

  // public API
  return {
    add: function (n) {
      result += n;
      return this;
    },
    subtract: function (n) {
      result -= n;
      return this;
    },
    multiply: function (n) {
      result *= n;
      return this;
    },
    getResult: function () {
      return result;
    },
  };
})();

calculator.add(10).multiply(2).subtract(5);
console.log("Result:", calculator.getResult()); // 15

console.log("\n=== 10. React의 렉시컬 스코프 ===");

function Component(props) {
  const state = { count: 0 };

  // 이벤트 핸들러는 컴포넌트의 렉시컬 환경 참조
  function handleClick() {
    console.log("State at definition:", state.count);
    state.count++;
  }

  handleClick(); // 0
  handleClick(); // 1

  return { state, handleClick };
}

const comp = Component({ name: "MyComponent" });
console.log("Final state:", comp.state);

console.log("\n=== 11. useEffect와 렉시컬 스코프 (Stale Closure) ===");

function ComponentWithEffect() {
  let count = 0;

  function effect() {
    // 이 함수는 정의 시점의 count를 캡처
    const timer = setInterval(() => {
      console.log("Count:", count); // 항상 0! (stale closure)
    }, 1000);

    // 1초 후 count 변경
    setTimeout(() => {
      count = 5;
      console.log("Count updated to:", count);
    }, 500);

    // 3초 후 타이머 정리
    setTimeout(() => {
      clearInterval(timer);
      console.log("Timer cleared");
    }, 3000);
  }

  effect();
}

// ComponentWithEffect();  // 주석 해제하여 테스트

console.log("\n=== 12. 렉시컬 환경 체인 ===");

const a = 1;

function first() {
  const b = 2;

  function second() {
    const c = 3;

    function third() {
      const d = 4;
      console.log("렉시컬 환경 체인을 통한 접근:");
      console.log("a:", a); // 전역
      console.log("b:", b); // first
      console.log("c:", c); // second
      console.log("d:", d); // third
    }

    third();
  }

  second();
}

first();

/*
third의 렉시컬 환경 체인:
third → second → first → global
*/

console.log("\n=== 13. 함수 팩토리 패턴 ===");

function makeMultiplier(factor) {
  // factor는 makeMultiplier의 렉시컬 환경에 저장
  return function (number) {
    return number * factor;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
const quadruple = makeMultiplier(4);

console.log("double(5):", double(5)); // 10
console.log("triple(5):", triple(5)); // 15
console.log("quadruple(5):", quadruple(5)); // 20

console.log("\n=== 14. 렉시컬 스코프와 this의 차이 ===");

const obj = {
  name: "Object",

  // 일반 함수: this는 호출 방식에 따라 결정 (동적)
  regularFunc: function () {
    console.log("Regular this:", this.name);

    function inner() {
      console.log("Inner this:", this?.name || "undefined"); // this 손실
    }
    inner();
  },

  // 화살표 함수: this는 렉시컬 스코프 따름
  arrowFunc: function () {
    console.log("Arrow outer this:", this.name);

    const inner = () => {
      console.log("Arrow inner this:", this.name); // 렉시컬 this
    };
    inner();
  },
};

obj.regularFunc();
console.log("---");
obj.arrowFunc();

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 출력을 예측해보세요:

const value = 'global';

function outer() {
  const value = 'outer';
  
  function inner() {
    console.log(value);
  }
  
  return inner;
}

const innerFunc = outer();
innerFunc();

정답: 'outer'

이유:
1. inner는 outer 내부에서 정의됨
2. inner의 렉시컬 환경은 outer의 렉시컬 환경을 참조
3. inner가 반환되어 전역에서 실행되어도, 
   정의된 위치의 렉시컬 환경을 기억 (클로저)
4. 따라서 outer의 value('outer')를 참조

이것이 렉시컬 스코프의 핵심입니다!
`);
