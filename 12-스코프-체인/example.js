/**
 * 11. 스코프 체인 - 실습 예제
 */

console.log("=== 1. 스코프 체인 기본 개념 ===");

const global = "global scope";

function outer() {
  const outerVar = "outer scope";

  function inner() {
    const innerVar = "inner scope";

    // 스코프 체인을 따라 변수 검색
    console.log("innerVar:", innerVar); // 1. inner scope
    console.log("outerVar:", outerVar); // 2. outer scope
    console.log("global:", global); // 3. global scope
  }

  inner();
}

outer();

// 스코프 체인: inner → outer → global

console.log("\n=== 2. 스코프 체인 시각화 ===");

const level0 = "level 0";

function level1() {
  const level1Var = "level 1";
  console.log("🔍 level1에서 검색:");
  console.log("  level1Var:", level1Var); // ✅ level1에서 발견
  console.log("  level0:", level0); // ✅ global에서 발견

  function level2() {
    const level2Var = "level 2";
    console.log("🔍 level2에서 검색:");
    console.log("  level2Var:", level2Var); // ✅ level2에서 발견
    console.log("  level1Var:", level1Var); // ✅ level1에서 발견
    console.log("  level0:", level0); // ✅ global에서 발견

    function level3() {
      const level3Var = "level 3";
      console.log("🔍 level3에서 검색:");
      console.log("  level3Var:", level3Var); // ✅ level3에서 발견
      console.log("  level2Var:", level2Var); // ✅ level2에서 발견
      console.log("  level1Var:", level1Var); // ✅ level1에서 발견
      console.log("  level0:", level0); // ✅ global에서 발견
    }

    level3();
  }

  level2();
}

level1();

console.log("\n=== 3. 변수 섀도잉 (Variable Shadowing) ===");

const x = "global x";

function shadowExample() {
  const x = "function x";
  console.log("function scope x:", x); // 'function x'

  {
    const x = "block x";
    console.log("block scope x:", x); // 'block x' (가장 가까운 x)
  }

  console.log("function scope x:", x); // 'function x'
}

shadowExample();
console.log("global x:", x); // 'global x'

// 내부 스코프의 변수가 외부 변수를 가림

console.log("\n=== 4. var의 함수 스코프 ===");

function varScope() {
  if (true) {
    var functionScoped = "I am function scoped";
  }

  console.log("functionScoped:", functionScoped); // ✅ 접근 가능
}

varScope();

console.log("\n=== 5. let/const의 블록 스코프 ===");

function blockScope() {
  if (true) {
    let blockScoped = "I am block scoped";
    console.log("inside block:", blockScoped); // ✅
  }

  // console.log('outside block:', blockScoped);  // ❌ ReferenceError
  console.log("블록 밖에서는 접근 불가");
}

blockScope();

console.log("\n=== 6. 스코프 체인과 클로저 ===");

function createCounter() {
  let count = 0; // createCounter의 스코프

  return {
    increment: function () {
      count++; // 스코프 체인을 통해 count 접근
      console.log("Count:", count);
      return count;
    },
    decrement: function () {
      count--; // 스코프 체인을 통해 count 접근
      console.log("Count:", count);
      return count;
    },
    getCount: function () {
      return count; // 스코프 체인을 통해 count 접근
    },
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1
console.log("Current count:", counter.getCount()); // 1

// 모든 메서드가 같은 count를 공유 (스코프 체인)

console.log("\n=== 7. 스코프 체인 검색 중단 ===");

const value = "global";

function outer() {
  const value = "outer";

  function inner() {
    const value = "inner";
    console.log(value); // 'inner' (검색 중단)
  }

  inner();
}

outer();

// 가장 가까운 스코프에서 변수를 찾으면 검색 중단

console.log("\n=== 8. 중첩 함수와 스코프 체인 ===");

function grandparent() {
  const grandparentVar = "grandparent";

  function parent() {
    const parentVar = "parent";

    function child() {
      const childVar = "child";

      console.log("child can access:");
      console.log("  childVar:", childVar);
      console.log("  parentVar:", parentVar);
      console.log("  grandparentVar:", grandparentVar);
    }

    child();
  }

  parent();
}

grandparent();

console.log("\n=== 9. 스코프 체인과 성능 ===");

// ❌ 비효율적: 깊은 스코프 체인
function inefficient() {
  const globalConfig = window.config || { setting: "default" };

  function level1() {
    function level2() {
      function level3() {
        // 여러 단계를 거쳐 globalConfig 접근
        console.log(globalConfig.setting);
      }
      level3();
    }
    level2();
  }
  level1();
}

// ✅ 효율적: 지역 변수에 저장
function efficient() {
  const globalConfig = window.config || { setting: "default" };

  function level1() {
    const config = globalConfig; // 지역 변수에 저장

    function level2() {
      function level3() {
        // 가까운 스코프에서 접근
        console.log(config.setting);
      }
      level3();
    }
    level2();
  }
  level1();
}

console.log("효율성 비교 (지역 변수 활용 권장)");

console.log("\n=== 10. 반복문과 스코프 ===");

// var: 함수 스코프 (같은 i를 공유)
console.log("var in loop:");
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var i:", i); // 3, 3, 3
  }, 100);
}

setTimeout(() => {
  // let: 블록 스코프 (각 반복마다 새로운 i)
  console.log("\nlet in loop:");
  for (let j = 0; j < 3; j++) {
    setTimeout(() => {
      console.log("let j:", j); // 0, 1, 2
    }, 100);
  }
}, 200);

console.log("\n=== 11. React 컴포넌트의 스코프 체인 ===");

function Component(props) {
  const componentVar = "component";

  function EventHandler() {
    const handlerVar = "handler";

    // 스코프 체인: handler → component → global
    console.log("🔍 EventHandler에서 접근:");
    console.log("  handlerVar:", handlerVar);
    console.log("  componentVar:", componentVar);
    console.log("  props:", props);
  }

  EventHandler();
}

Component({ name: "MyComponent" });

console.log("\n=== 12. useEffect와 스코프 체인 (시뮬레이션) ===");

function ComponentWithEffect(props) {
  const state = { count: 0 };

  // useEffect 시뮬레이션
  function effect() {
    console.log("Effect는 컴포넌트의 스코프를 참조:");
    console.log("  state:", state);
    console.log("  props:", props);

    // 클린업 함수도 같은 스코프 체인
    return function cleanup() {
      console.log("  Cleanup:", state, props);
    };
  }

  const cleanupFn = effect();
  cleanupFn();
}

ComponentWithEffect({ userId: 123 });

console.log("\n=== 13. 즉시 실행 함수와 스코프 ===");

// IIFE (Immediately Invoked Function Expression)
(function () {
  const privateVar = "I am private";
  console.log("IIFE 내부:", privateVar);
})();

// console.log(privateVar);  // ❌ ReferenceError

// 스코프를 만들어 변수를 격리

console.log("\n=== 14. 모듈 패턴과 스코프 체인 ===");

const module = (function () {
  // private 변수
  let privateCount = 0;

  // public API
  return {
    increment: function () {
      privateCount++; // 스코프 체인으로 접근
      return privateCount;
    },
    getCount: function () {
      return privateCount;
    },
  };
})();

console.log("module.increment():", module.increment()); // 1
console.log("module.increment():", module.increment()); // 2
console.log("module.getCount():", module.getCount()); // 2
// console.log(module.privateCount);  // undefined (private)

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 출력을 예측해보세요:

const x = 10;

function foo() {
  console.log(x);  // ?
}

function bar() {
  const x = 20;
  foo();
}

bar();

정답: 10

이유: 스코프는 함수가 정의된 위치에서 결정됩니다.
foo는 전역에서 정의되었으므로 전역의 x(10)를 참조합니다.
(렉시컬 스코프 - 다음 챕터에서 자세히!)
`);
