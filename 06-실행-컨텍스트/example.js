/**
 * 05. 실행 컨텍스트 - 실습 예제
 */

console.log("=== 1. 전역 실행 컨텍스트 ===");

// 전역 코드가 실행되면 전역 실행 컨텍스트 생성
var globalVar = "I am global";
let globalLet = "Global let";

function globalFunc() {
  console.log("Global function");
}

console.log("전역 컨텍스트에서 실행됨");
console.log("this:", this); // 전역 객체 (브라우저: window, Node.js: global)

console.log("\n=== 2. 함수 실행 컨텍스트 ===");

function outerFunction() {
  console.log("outerFunction 실행 컨텍스트 생성");

  var outerVar = "outer variable";

  function innerFunction() {
    console.log("innerFunction 실행 컨텍스트 생성");
    console.log("외부 변수 접근:", outerVar);
  }

  innerFunction();
  console.log("innerFunction 실행 컨텍스트 제거");
}

outerFunction();
console.log("outerFunction 실행 컨텍스트 제거");

// 실행 컨텍스트 스택:
// [Global] → [Global, outerFunction]
// → [Global, outerFunction, innerFunction]
// → [Global, outerFunction] → [Global]

console.log("\n=== 3. 실행 컨텍스트 생성 과정 시뮬레이션 ===");

function demonstrateContext() {
  // === 생성 단계 (Creation Phase) ===
  // 1. 렉시컬 환경 생성
  // 2. this 바인딩
  // 3. 호이스팅:
  //    - 함수 선언문: 전체 저장
  //    - var: undefined로 초기화
  //    - let/const: 초기화 안됨 (TDZ)

  console.log("함수 선언문:", typeof greet); // 'function' (호이스팅됨)
  console.log("var 변수:", varVariable); // undefined (호이스팅됨)
  // console.log('let 변수:', letVariable);   // ReferenceError (TDZ)

  // === 실행 단계 (Execution Phase) ===
  var varVariable = "var value";
  let letVariable = "let value";
  const constVariable = "const value";

  function greet() {
    return "Hello!";
  }

  console.log("실행 후:", varVariable, letVariable, constVariable);
}

demonstrateContext();

console.log("\n=== 4. 렉시컬 환경 구조 시각화 ===");

/*
ExecutionContext (demonstrateContext) = {
  LexicalEnvironment: {
    EnvironmentRecord: {
      // 함수 선언
      greet: <function>,
      // let, const 변수
      letVariable: <uninitialized> → 'let value',
      constVariable: <uninitialized> → 'const value'
    },
    OuterEnvironmentReference: GlobalEnvironment
  },
  
  VariableEnvironment: {
    EnvironmentRecord: {
      // var 변수
      varVariable: undefined → 'var value'
    }
  },
  
  ThisBinding: global object or undefined (strict mode)
}
*/

console.log("렉시컬 환경 구조는 주석 참고");

console.log("\n=== 5. 스코프 체인과 외부 환경 참조 ===");

var global = "global";

function level1() {
  var level1Var = "level1";

  function level2() {
    var level2Var = "level2";

    function level3() {
      var level3Var = "level3";

      // 스코프 체인을 따라 변수 검색
      console.log(level3Var); // 현재 스코프
      console.log(level2Var); // 외부 환경 참조 → level2
      console.log(level1Var); // 외부 환경 참조 → level2 → level1
      console.log(global); // 외부 환경 참조 → level2 → level1 → global
    }

    level3();
  }

  level2();
}

level1();

// level3의 외부 환경 참조: level2
// level2의 외부 환경 참조: level1
// level1의 외부 환경 참조: Global

console.log("\n=== 6. 호이스팅의 내부 동작 ===");

function hoistingExample() {
  console.log("=== 생성 단계에서 일어나는 일 ===");

  // 1. 함수 선언문: 전체가 메모리에 저장
  console.log(typeof declaredFunction); // 'function'

  // 2. var: undefined로 초기화
  console.log(varHoisted); // undefined

  // 3. let/const: TDZ (Temporal Dead Zone)
  // console.log(letHoisted);  // ReferenceError

  console.log("\n=== 실행 단계 ===");

  var varHoisted = "Now initialized";
  let letHoisted = "Also initialized";

  function declaredFunction() {
    return "I am hoisted!";
  }

  console.log(varHoisted); // 'Now initialized'
  console.log(letHoisted); // 'Also initialized'
  console.log(declaredFunction()); // 'I am hoisted!'
}

hoistingExample();

console.log("\n=== 7. 클로저와 실행 컨텍스트 ===");

function createCounter() {
  let count = 0; // createCounter의 렉시컬 환경에 저장

  return function increment() {
    // increment의 외부 환경 참조 → createCounter의 렉시컬 환경
    count++;
    console.log("Count:", count);
    return count;
  };
}

const counter1 = createCounter(); // createCounter 실행 컨텍스트 생성 후 제거
// 하지만 렉시컬 환경은 유지됨 (클로저)

counter1(); // 1 - increment가 createCounter의 환경을 기억
counter1(); // 2
counter1(); // 3

const counter2 = createCounter(); // 새로운 렉시컬 환경 생성
counter2(); // 1 - 독립적인 count

console.log("\n=== 8. this 바인딩 ===");

// 전역 컨텍스트
console.log("전역 this:", typeof this); // object

// 함수 컨텍스트
function regularFunction() {
  console.log("일반 함수 this:", typeof this);
  // 비엄격 모드: 전역 객체
  // 엄격 모드: undefined
}

regularFunction();

// 메서드 컨텍스트
const obj = {
  name: "Object",
  method: function () {
    console.log("메서드 this:", this.name); // 'Object'
  },
};

obj.method();

console.log("\n=== 9. 실행 컨텍스트 스택 추적 ===");

function first() {
  console.log("1. first() 실행");
  console.trace("📍 현재 스택:");
  second();
  console.log("5. first() 종료 전");
}

function second() {
  console.log("2. second() 실행");
  third();
  console.log("4. second() 종료 전");
}

function third() {
  console.log("3. third() 실행 및 종료");
}

first();
console.log("6. 전역 컨텍스트로 돌아옴");

console.log("\n=== 10. var vs let/const의 환경 레코드 ===");

function compareDeclarations() {
  // var는 VariableEnvironment의 EnvironmentRecord에 저장
  // undefined로 초기화됨
  console.log("var before:", typeof varDeclaration); // undefined

  // let은 LexicalEnvironment의 EnvironmentRecord에 저장
  // 초기화되지 않음 (TDZ)
  // console.log('let before:', letDeclaration);  // ReferenceError

  var varDeclaration = "var";
  let letDeclaration = "let";

  console.log("var after:", varDeclaration);
  console.log("let after:", letDeclaration);
}

compareDeclarations();

console.log("\n=== 11. React 컴포넌트와 실행 컨텍스트 (시뮬레이션) ===");

// React 컴포넌트는 함수이므로 호출될 때마다 실행 컨텍스트 생성
function Component(props) {
  console.log("🔷 Component 렌더링 (실행 컨텍스트 생성)");

  // 각 렌더링마다 독립적인 실행 컨텍스트
  const state = { count: props.count };

  // 클로저를 사용하는 이벤트 핸들러
  function handleClick() {
    // 이 함수는 Component 실행 컨텍스트의 state를 참조 (클로저)
    console.log("State at closure creation:", state.count);
  }

  return { state, handleClick };
}

// 첫 번째 렌더링
const render1 = Component({ count: 0 });
render1.handleClick(); // 0

// 두 번째 렌더링 (새로운 실행 컨텍스트)
const render2 = Component({ count: 1 });
render2.handleClick(); // 1

// 각 렌더링은 독립적인 실행 컨텍스트를 가짐

console.log("\n=== 12. 실행 컨텍스트와 메모리 ===");

function memoryExample() {
  // 실행 컨텍스트 생성
  let largeArray = new Array(1000000).fill("data");

  function getLength() {
    return largeArray.length; // 클로저
  }

  return getLength;
}

const getter = memoryExample();
// memoryExample의 실행 컨텍스트는 제거되었지만,
// getLength가 largeArray를 참조하므로 렉시컬 환경은 메모리에 유지됨

console.log("배열 크기:", getter());

// 메모리 해제를 위해서는 참조를 제거해야 함
// getter = null;

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 실행 컨텍스트 스택 변화를 추적해보세요:

function a() {
  b();
}

function b() {
  c();
}

function c() {
  console.log('c');
}

a();

정답:
1. [Global EC]
2. [Global EC, a()]
3. [Global EC, a(), b()]
4. [Global EC, a(), b(), c()]
5. [Global EC, a(), b()]
6. [Global EC, a()]
7. [Global EC]
`);
