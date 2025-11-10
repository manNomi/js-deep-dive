/**
 * 09. 변수 객체 - 실습 예제
 */

console.log("=== 1. 전역 변수 객체 ===");

// 전역 컨텍스트의 변수 객체 = 전역 객체
var globalVar = "I am global";

// 브라우저 환경
if (typeof window !== "undefined") {
  console.log("window.globalVar:", window.globalVar);
}

// Node.js 환경
if (typeof global !== "undefined") {
  console.log("global에는 var가 직접 저장되지 않음 (모듈 스코프)");
}

console.log("전역 변수:", globalVar);

console.log("\n=== 2. 함수의 변수 객체 (활성 객체) ===");

function demonstrateVO(param1, param2) {
  console.log("=== 생성 단계 후의 변수 객체 ===");
  console.log("param1:", param1); // 'arg1'
  console.log("param2:", param2); // 'arg2'
  console.log("varVariable:", varVariable); // undefined (호이스팅)
  console.log("funcDeclaration:", typeof funcDeclaration); // 'function'
  // console.log('letVariable:', letVariable);  // ReferenceError (TDZ)

  /*
  변수 객체 (VO) = {
    param1: 'arg1',
    param2: 'arg2',
    varVariable: undefined,
    funcDeclaration: <function>,
    letVariable: <uninitialized>,
    arguments: ['arg1', 'arg2']
  }
  */

  console.log("\n=== 실행 단계 ===");
  var varVariable = "var value";
  let letVariable = "let value";

  function funcDeclaration() {
    return "function declaration";
  }

  console.log("varVariable:", varVariable); // 'var value'
  console.log("letVariable:", letVariable); // 'let value'
  console.log("funcDeclaration():", funcDeclaration());
}

demonstrateVO("arg1", "arg2");

console.log("\n=== 3. 변수 객체 생성 순서 ===");

function creationOrder(a, b) {
  // 1. 매개변수 생성
  console.log("Step 1 - Parameters:", a, b);

  // 2. 함수 선언 처리 (전체가 메모리에 저장)
  console.log("Step 2 - Function:", typeof myFunc); // 'function'

  // 3. 변수 선언 처리 (undefined로 초기화)
  console.log("Step 3 - Var:", myVar); // undefined

  var myVar = "variable";

  function myFunc() {
    return "I am hoisted completely";
  }
}

creationOrder(1, 2);

console.log("\n=== 4. 함수 vs 변수 우선순위 ===");

function priority() {
  console.log(typeof foo); // 'function' (함수가 우선)

  // 변수 선언
  var foo = "variable";

  // 함수 선언
  function foo() {
    return "function";
  }

  console.log(typeof foo); // 'string' (실행 단계에서 변수 할당)
}

priority();

/*
변수 객체 생성 과정:
1. 함수 선언: foo = <function>
2. 변수 선언: foo가 이미 있으므로 무시
3. 실행: foo = 'variable'로 재할당
*/

console.log("\n=== 5. arguments 객체 ===");

function showArguments(a, b, c) {
  // arguments는 변수 객체의 일부
  console.log("arguments:", arguments);
  console.log("arguments.length:", arguments.length);
  console.log("arguments[0]:", arguments[0]);

  // 매개변수와 연결됨 (var의 경우)
  arguments[0] = 100;
  console.log("a after change:", a); // 100 (연결됨)
}

showArguments(1, 2, 3, 4, 5);

// 엄격 모드에서는 연결 안됨
function strictArguments(a) {
  "use strict";
  arguments[0] = 100;
  console.log("Strict mode - a:", a); // 1 (연결 안됨)
}

strictArguments(1);

console.log("\n=== 6. 스코프 체인과 변수 객체 ===");

var global = "global";

function outer() {
  var outerVar = "outer";

  function inner() {
    var innerVar = "inner";

    // 스코프 체인을 따라 변수 검색
    console.log(innerVar); // inner VO
    console.log(outerVar); // outer VO (외부 참조)
    console.log(global); // global VO (외부 참조)
  }

  inner();
}

outer();

/*
inner의 스코프 체인:
[inner VO] → [outer VO] → [global VO]
*/

console.log("\n=== 7. 클로저와 변수 객체 ===");

function createCounter() {
  var count = 0; // createCounter의 변수 객체에 저장

  return function () {
    count++; // 외부 함수의 변수 객체 참조 (클로저)
    console.log("Count:", count);
    return count;
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2

// createCounter의 변수 객체는 클로저에 의해 유지됨

console.log("\n=== 8. var vs let/const 저장 위치 ===");

function compareStorage() {
  // var: Variable Environment
  console.log("var before:", typeof varDecl); // undefined (호이스팅)

  // let/const: Lexical Environment (TDZ)
  // console.log('let before:', letDecl);  // ReferenceError

  var varDecl = "var";
  let letDecl = "let";
  const constDecl = "const";

  console.log("var:", varDecl);
  console.log("let:", letDecl);
  console.log("const:", constDecl);
}

compareStorage();

console.log("\n=== 9. 블록 스코프와 환경 레코드 ===");

function blockScope() {
  var functionScoped = "function scope";

  {
    // 새로운 렉시컬 환경 생성
    let blockScoped = "block scope";
    const alsoBlockScoped = "also block scope";

    console.log("Inside block:", blockScoped);
    console.log("Function var:", functionScoped);
  }

  console.log("Outside block:", functionScoped);
  // console.log('Outside block:', blockScoped);  // ReferenceError
}

blockScope();

console.log("\n=== 10. 함수 표현식 vs 선언문 ===");

function hoistingComparison() {
  // 함수 선언문: 전체가 호이스팅
  console.log("Declaration:", typeof funcDeclaration); // 'function'

  // 함수 표현식: 변수만 호이스팅
  console.log("Expression:", typeof funcExpression); // 'undefined'

  function funcDeclaration() {
    return "I am a declaration";
  }

  var funcExpression = function () {
    return "I am an expression";
  };

  console.log("After:", typeof funcExpression); // 'function'
}

hoistingComparison();

console.log("\n=== 11. with 문과 변수 객체 (사용 비권장) ===");

// with는 새로운 변수 객체를 생성합니다 (사용하지 마세요!)
const obj = { x: 10, y: 20 };

console.log("with 문 사용 (비권장):");
try {
  with (obj) {
    console.log(x, y); // obj의 속성을 직접 참조
  }
} catch (e) {
  console.log("엄격 모드에서는 with 사용 불가");
}

console.log("\n=== 12. React 컴포넌트의 환경 레코드 (시뮬레이션) ===");

function Component(props) {
  console.log("🔷 Component 렌더링 - 환경 레코드 생성");

  // 환경 레코드에 저장되는 것들
  const state = { count: 0 };
  const computedValue = props.value * 2;

  function handleClick() {
    console.log("클릭 - 상위 환경 레코드 참조 (클로저)");
    console.log("State:", state.count);
  }

  /*
  Environment Record = {
    state: { count: 0 },
    computedValue: 10,
    handleClick: <function>,
    props: { value: 5 }
  }
  */

  return { state, handleClick };
}

const component = Component({ value: 5 });
component.handleClick();

console.log("\n=== 13. 실행 컨텍스트 스택과 변수 객체 ===");

function first() {
  var firstVar = "first";
  console.log("first() - 변수 객체 생성");

  second();
}

function second() {
  var secondVar = "second";
  console.log("second() - 변수 객체 생성");

  third();
}

function third() {
  var thirdVar = "third";
  console.log("third() - 변수 객체 생성");
}

first();

// 각 함수 호출마다 새로운 변수 객체가 생성됨

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드에서 변수 객체의 상태를 예측해보세요:

function test() {
  console.log(a);  // ?
  console.log(b);  // ?
  
  var a = 1;
  function b() {}
}

test();

정답:
undefined (var는 undefined로 초기화)
function (함수 선언문은 전체가 호이스팅)

변수 객체 생성 단계:
{
  b: <function>,
  a: undefined
}
`);
