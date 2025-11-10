/**
 * 03. 콜스택의 개념 - 실습 예제
 */

console.log("=== 1. 기본적인 콜스택 동작 ===");

function first() {
  console.log("first 함수 시작");
  second();
  console.log("first 함수 끝");
}

function second() {
  console.log("second 함수 시작");
  third();
  console.log("second 함수 끝");
}

function third() {
  console.log("third 함수 실행");
}

first();

// 콜스택 변화:
// [] → [first] → [first, second] → [first, second, third]
// → [first, second] → [first] → []

// 출력 순서:
// first 함수 시작
// second 함수 시작
// third 함수 실행
// second 함수 끝
// first 함수 끝

console.log("\n=== 2. 콜스택 시각화 ===");

function visualizeStack() {
  console.log("1. visualizeStack 호출");
  console.trace("📍 현재 콜스택:"); // 스택 트레이스 출력

  innerFunction();
}

function innerFunction() {
  console.log("2. innerFunction 호출");
  console.trace("📍 현재 콜스택:");
}

visualizeStack();

// console.trace()를 사용하면 현재 콜스택을 볼 수 있습니다!

console.log("\n=== 3. 스택 오버플로우 발생 예제 ===");

// ❌ 주의: 이 코드를 실행하면 브라우저/Node.js가 멈출 수 있습니다!
// 실습할 때는 주석을 해제하세요

/*
let callCount = 0;

function infiniteRecursion() {
  callCount++;
  console.log(`호출 횟수: ${callCount}`);
  infiniteRecursion(); // 종료 조건이 없음!
}

try {
  infiniteRecursion();
} catch (error) {
  console.error('❌ 에러 발생:', error.message);
  console.log(`최대 호출 횟수: ${callCount}`);
}
*/

console.log("(스택 오버플로우 예제는 주석 처리되어 있습니다)");

console.log("\n=== 4. 올바른 재귀 함수 (종료 조건 있음) ===");

function countdown(n) {
  console.log(n);

  // 종료 조건 (Base Case)
  if (n <= 0) {
    console.log("완료!");
    return;
  }

  // 재귀 호출
  countdown(n - 1);
}

countdown(5);

// 콜스택 변화:
// [countdown(5)] → [countdown(5), countdown(4)]
// → [countdown(5), countdown(4), countdown(3)]
// → [countdown(5), countdown(4), countdown(3), countdown(2)]
// → [countdown(5), countdown(4), countdown(3), countdown(2), countdown(1)]
// → [countdown(5), countdown(4), countdown(3), countdown(2), countdown(1), countdown(0)]
// → ... → []

console.log("\n=== 5. 재귀 함수 실용 예제: 팩토리얼 ===");

function factorial(n) {
  console.log(`factorial(${n}) 호출`);

  // 종료 조건
  if (n <= 1) {
    console.log("Base Case 도달: 1 반환");
    return 1;
  }

  // 재귀 호출
  const result = n * factorial(n - 1);
  console.log(`factorial(${n}) = ${result} 반환`);
  return result;
}

console.log("5! =", factorial(5));

// 콜스택과 반환값의 흐름:
// factorial(5) → 5 * factorial(4)
//   factorial(4) → 4 * factorial(3)
//     factorial(3) → 3 * factorial(2)
//       factorial(2) → 2 * factorial(1)
//         factorial(1) → 1 (Base Case)
//       factorial(2) → 2 * 1 = 2
//     factorial(3) → 3 * 2 = 6
//   factorial(4) → 4 * 6 = 24
// factorial(5) → 5 * 24 = 120

console.log("\n=== 6. 비동기와 콜스택 ===");

console.log("A - 동기 시작");

setTimeout(() => {
  console.log("B - 타이머 콜백");
}, 0);

Promise.resolve().then(() => {
  console.log("C - Promise");
});

console.log("D - 동기 끝");

// 출력 순서: A → D → C → B

// 왜 이런 순서일까?
// 1. 'A' 출력 → 콜스택: [console.log]
// 2. setTimeout → Web API로 전달, 콜스택에서 제거
// 3. Promise.then → Microtask Queue로 전달
// 4. 'D' 출력 → 콜스택: [console.log]
// 5. 콜스택이 비면, Microtask Queue 먼저 실행 ('C' 출력)
// 6. Task Queue 실행 ('B' 출력)

console.log("\n=== 7. 스택 트레이스로 디버깅하기 ===");

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

function processOrder(order) {
  const total = calculateTotal(order.items);
  return total;
}

function handleCheckout(user, order) {
  console.log(`사용자 ${user.name}의 주문 처리 중...`);
  const amount = processOrder(order);
  console.log(`총액: ${amount}원`);
}

try {
  handleCheckout(
    { name: "홍길동" },
    { items: [{ name: "상품1", price: 1000 }, { name: "상품2" }] } // ❌ price 누락!
  );
} catch (error) {
  console.error("\n❌ 에러 발생!");
  console.error("메시지:", error.message);
  console.error("\n스택 트레이스:");
  console.error(error.stack);

  // 스택 트레이스를 읽는 법:
  // 1. 가장 위: 에러가 발생한 정확한 위치
  // 2. 아래로 내려갈수록: 함수 호출 경로
  // 3. 역순으로 읽으면 실행 흐름 파악 가능
}

console.log("\n=== 8. 콜스택 크기 측정 ===");

function measureStackSize() {
  let depth = 0;

  function recurse() {
    depth++;
    recurse();
  }

  try {
    recurse();
  } catch (error) {
    console.log(
      `현재 환경의 최대 콜스택 크기: 약 ${depth.toLocaleString()} 프레임`
    );
  }
}

measureStackSize();

console.log("\n=== 9. React 컴포넌트 렌더링과 콜스택 (시뮬레이션) ===");

// React 컴포넌트 렌더링 시뮬레이션
function App() {
  console.log("📱 App 렌더링");
  return UserList();
}

function UserList() {
  console.log("  📋 UserList 렌더링");
  const users = [
    { id: 1, name: "유저1" },
    { id: 2, name: "유저2" },
  ];
  return users.map((user) => UserCard(user));
}

function UserCard(user) {
  console.log(`    👤 UserCard 렌더링 (${user.name})`);
  return UserAvatar(user);
}

function UserAvatar(user) {
  console.log(`      🖼️ UserAvatar 렌더링 (${user.name})`);
  return `Avatar of ${user.name}`;
}

console.log("React 컴포넌트 트리 렌더링:");
App();

// 콜스택 흐름:
// [App] → [App, UserList] → [App, UserList, UserCard]
// → [App, UserList, UserCard, UserAvatar] → ...

console.log("\n=== 10. 꼬리 재귀 최적화 (Tail Call Optimization) ===");

// ❌ 일반 재귀 - 스택 프레임이 쌓임
function sumNormal(n, acc = 0) {
  if (n === 0) return acc;
  return sumNormal(n - 1, acc + n); // 꼬리 위치에서 재귀 호출
}

// 대부분의 JavaScript 엔진은 TCO를 지원하지 않지만,
// ES6 스펙에는 포함되어 있습니다.

console.log("1부터 10까지의 합:", sumNormal(10));

// ✅ 반복문으로 변환 - 스택 오버플로우 방지
function sumIterative(n) {
  let acc = 0;
  for (let i = n; i > 0; i--) {
    acc += i;
  }
  return acc;
}

console.log("1부터 100000까지의 합:", sumIterative(100000));

console.log("\n=== 연습 문제 ===");
console.log(`
다음 코드의 출력 순서를 예측해보세요:

function a() {
  console.log('a 시작');
  b();
  console.log('a 끝');
}

function b() {
  console.log('b 시작');
  c();
  console.log('b 끝');
}

function c() {
  console.log('c');
}

a();

정답: a 시작 → b 시작 → c → b 끝 → a 끝
`);
