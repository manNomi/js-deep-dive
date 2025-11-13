// ============================================
// 15. 힙의 특징 - 실습 예제
// ============================================

console.log("=== 1. 힙 메모리: 동적 할당 ===\n");

// 객체는 힙에 동적으로 할당됨
const user = {
  name: "John",
  age: 30,
};

// 런타임에 속성 추가 가능
user.email = "john@example.com";
user.hobbies = ["reading", "coding"];

console.log("동적으로 확장된 객체:", user);
console.log();

console.log("=== 2. 참조 타입의 힙 저장 ===\n");

// 배열도 힙에 저장
const numbers = [1, 2, 3, 4, 5];

// 중첩 객체도 모두 힙에 저장
const person = {
  name: "Alice",
  address: {
    city: "Seoul",
    country: "Korea",
  },
  friends: ["Bob", "Charlie"],
};

console.log("배열:", numbers);
console.log("중첩 객체:", person);
console.log("모든 참조 타입은 힙에 저장됨\n");

console.log("=== 3. 힙 메모리 참조 ===\n");

const obj1 = { id: 1, name: "Object 1" };
const obj2 = { id: 2, name: "Object 2" };
const obj3 = { id: 3, name: "Object 3" };

// 각 객체는 독립적인 힙 메모리 주소를 가짐
console.log("obj1:", obj1); // 메모리 주소: 예) 0x1234
console.log("obj2:", obj2); // 메모리 주소: 예) 0x5678
console.log("obj3:", obj3); // 메모리 주소: 예) 0x9ABC
console.log("각 객체는 힙의 다른 위치에 저장됨\n");

console.log("=== 4. 가비지 컬렉션 - 도달 가능성 ===\n");

let reachable = { name: "Reachable" };
console.log("도달 가능한 객체:", reachable);

function createTemp() {
  let temp = { name: "Temporary" };
  console.log("임시 객체 생성:", temp);
  // 함수 종료 후 temp는 도달 불가능 → GC 대상
}

createTemp();
console.log("함수 종료 후 temp 객체는 GC 대상이 됨\n");

console.log("=== 5. 참조 제거와 GC ===\n");

let data = { value: [1, 2, 3, 4, 5] };
console.log("데이터 생성:", data);

// 참조 제거
data = null;
console.log("참조 제거 후:", data);
console.log("이전 객체는 이제 GC 대상\n");

console.log("=== 6. 메모리 누수 패턴 1: 전역 변수 ===\n");

// ❌ 의도치 않은 전역 변수 (메모리 누수)
function createGlobalLeak() {
  // var, let, const 없이 선언
  accidentalGlobal = { data: "leaked" };
}

createGlobalLeak();
console.log("전역에 누수된 변수:", typeof accidentalGlobal);

// ✅ 올바른 방법
function createLocal() {
  const localVar = { data: "safe" };
  return localVar;
}

const safeData = createLocal();
console.log("안전하게 관리되는 변수:", safeData);
console.log();

console.log("=== 7. 메모리 누수 패턴 2: 타이머 ===\n");

let intervalCount = 0;

// ❌ 메모리 누수 - 타이머가 계속 실행
const leakyInterval = setInterval(() => {
  intervalCount++;
  const largeData = new Array(1000).fill("data");
  if (intervalCount >= 3) {
    console.log(`누수 타이머 실행 ${intervalCount}회`);
  }
}, 100);

// ✅ 올바른 방법 - 클린업
setTimeout(() => {
  clearInterval(leakyInterval);
  console.log("타이머 정리됨 - 메모리 해제 가능\n");
}, 500);

console.log("=== 8. 메모리 누수 패턴 3: 클로저 ===\n");

// ❌ 불필요한 클로저 참조
function createHeavyClosure() {
  const heavyData = new Array(10000).fill("heavy");

  return function lightFunction() {
    // heavyData를 사용하지 않지만 클로저로 참조됨
    return "Hello";
  };
}

const heavy = createHeavyClosure();
console.log("클로저 실행:", heavy());
console.log("heavyData는 사용되지 않지만 메모리에 유지됨");

// ✅ 필요한 데이터만 참조
function createLightClosure() {
  const lightData = "Hello";

  return function () {
    return lightData;
  };
}

const light = createLightClosure();
console.log("최적화된 클로저:", light());
console.log();

console.log("=== 9. 순환 참조와 GC ===\n");

// 순환 참조 (과거에는 문제였으나 현대 GC는 처리 가능)
const objA = { name: "A" };
const objB = { name: "B" };

objA.ref = objB;
objB.ref = objA;

console.log("objA가 objB를 참조:", objA.ref.name);
console.log("objB가 objA를 참조:", objB.ref.name);
console.log("현대 GC는 순환 참조도 처리 가능\n");

console.log("=== 10. 약한 참조 (WeakMap, WeakSet) ===\n");

// WeakMap은 GC를 방해하지 않음
const weakMap = new WeakMap();
let key = { id: 1 };

weakMap.set(key, "some value");
console.log("WeakMap에 저장:", weakMap.get(key));

// key 참조 제거
key = null;
console.log("key를 null로 설정 → GC 가능");
console.log("WeakMap은 GC를 방해하지 않음\n");

console.log("=== 11. 객체 풀링 패턴 ===\n");

// 객체를 재사용하여 GC 부담 감소
class ObjectPool {
  constructor(createFn, resetFn) {
    this.pool = [];
    this.createFn = createFn;
    this.resetFn = resetFn;
  }

  acquire() {
    if (this.pool.length > 0) {
      return this.pool.pop(); // 재사용
    }
    return this.createFn(); // 새로 생성
  }

  release(obj) {
    this.resetFn(obj);
    this.pool.push(obj);
  }
}

// 파티클 풀 생성
const particlePool = new ObjectPool(
  () => ({ x: 0, y: 0, vx: 0, vy: 0 }),
  (obj) => {
    obj.x = 0;
    obj.y = 0;
    obj.vx = 0;
    obj.vy = 0;
  }
);

// 파티클 획득
const particle1 = particlePool.acquire();
particle1.x = 100;
particle1.y = 200;
console.log("파티클 획득:", particle1);

// 파티클 반환
particlePool.release(particle1);
console.log("파티클 풀에 반환 - 재사용 가능\n");

console.log("=== 12. 메모리 사용량 측정 (Node.js) ===\n");

if (typeof process !== "undefined" && process.memoryUsage) {
  const used = process.memoryUsage();

  console.log("힙 메모리 정보:");
  console.log(`- 전체 힙 크기: ${Math.round(used.heapTotal / 1024 / 1024)} MB`);
  console.log(`- 사용 중인 힙: ${Math.round(used.heapUsed / 1024 / 1024)} MB`);
  console.log(`- 외부 메모리: ${Math.round(used.external / 1024 / 1024)} MB`);
  console.log();
}

console.log("=== 13. 메모리 할당 최적화 ===\n");

// ❌ 매번 새 객체 생성
function inefficient() {
  for (let i = 0; i < 5; i++) {
    const temp = { value: i };
    console.log("새 객체 생성:", temp);
  }
}

console.log("비효율적인 방법:");
inefficient();

// ✅ 객체 재사용
function efficient() {
  const reusable = { value: 0 };
  for (let i = 0; i < 5; i++) {
    reusable.value = i;
    console.log("객체 재사용:", reusable);
  }
}

console.log("\n효율적인 방법:");
efficient();
console.log();

console.log("=== 14. 대용량 데이터 처리 ===\n");

// ❌ 모든 데이터를 메모리에 로드
function loadAllData() {
  const allData = [];
  for (let i = 0; i < 10; i++) {
    allData.push({ id: i, data: new Array(1000).fill(i) });
  }
  console.log(`모든 데이터 로드: ${allData.length}개`);
  return allData;
}

loadAllData();

// ✅ 스트리밍 방식
function* streamData() {
  for (let i = 0; i < 10; i++) {
    yield { id: i, data: new Array(1000).fill(i) };
  }
}

console.log("\n스트리밍 방식:");
let count = 0;
for (const item of streamData()) {
  count++;
  if (count <= 3) {
    console.log(`데이터 처리 중: ID ${item.id}`);
  }
}
console.log(`총 ${count}개 처리 완료 (메모리 효율적)\n`);

console.log("=== 15. React 패턴: useMemo로 메모리 최적화 ===\n");

// React에서 사용할 패턴 시뮬레이션
function simulateUseMemo() {
  const cache = new Map();

  function useMemoSimulation(factory, deps) {
    const key = JSON.stringify(deps);

    if (cache.has(key)) {
      console.log("캐시에서 반환 (재사용)");
      return cache.get(key);
    }

    console.log("새로 계산");
    const value = factory();
    cache.set(key, value);
    return value;
  }

  // 첫 번째 호출
  const result1 = useMemoSimulation(() => ({ theme: "dark" }), []);

  // 두 번째 호출 (같은 의존성)
  const result2 = useMemoSimulation(() => ({ theme: "dark" }), []);

  console.log("result1 === result2:", result1 === result2);
}

simulateUseMemo();
console.log();

console.log("=== 실습 과제 ===\n");

console.log("1. 메모리 누수를 발생시키는 코드:");
console.log(`
// ❌ 메모리 누수
let globalArray = [];
setInterval(() => {
  globalArray.push(new Array(1000));
}, 1000);
`);

console.log("\n2. 메모리 누수를 해결한 코드:");
console.log(`
// ✅ 클린업 사용
let data = [];
const intervalId = setInterval(() => {
  data.push(new Array(1000));
}, 1000);

// 필요없을 때 정리
clearInterval(intervalId);
data = null;
`);

console.log("\n3. React 메모리 최적화:");
console.log(`
// ❌ 매번 새 객체 생성
function Component() {
  const config = { theme: 'dark' };  // 매 렌더링마다 새로 생성
  return <Child config={config} />;
}

// ✅ useMemo로 재사용
function Component() {
  const config = useMemo(() => ({ theme: 'dark' }), []);
  return <Child config={config} />;
}
`);
