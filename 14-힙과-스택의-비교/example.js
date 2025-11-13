// ============================================
// 14. 힙과 스택의 비교 - 실습 예제
// ============================================

console.log("=== 1. 스택 메모리: 원시 타입 ===\n");

// 원시 타입은 스택에 저장되고, 값이 복사됨
let num1 = 100;
let num2 = num1; // 값 복사

num2 = 200;

console.log("num1:", num1); // 100
console.log("num2:", num2); // 200
console.log("서로 독립적인 값\n");

console.log("=== 2. 힙 메모리: 참조 타입 ===\n");

// 객체는 힙에 저장되고, 참조(주소)가 복사됨
let obj1 = { value: 100 };
let obj2 = obj1; // 참조 복사

obj2.value = 200;

console.log("obj1.value:", obj1.value); // 200
console.log("obj2.value:", obj2.value); // 200
console.log("같은 객체를 참조\n");

console.log("=== 3. 메모리 구조 시각화 ===\n");

function visualizeMemory() {
  // 스택
  let stackVar = 42;

  // 힙
  let heapVar = { data: 42 };

  console.log("스택에 저장된 값:", stackVar);
  console.log("스택에 저장된 참조:", heapVar);
  console.log("힙에 저장된 실제 객체:", heapVar.data);
}

visualizeMemory();
console.log();

console.log("=== 4. 스택 프레임 생성과 소멸 ===\n");

function outer() {
  let outerVar = "외부 함수"; // 스택에 저장
  console.log("outer 함수 시작:", outerVar);

  function inner() {
    let innerVar = "내부 함수"; // 새로운 스택 프레임
    console.log("inner 함수:", innerVar);
    console.log("outer 변수 접근:", outerVar);
  }

  inner(); // 스택 프레임 추가
  console.log("inner 함수 종료 후 - 스택 프레임 제거됨\n");
}

outer();

console.log("=== 5. 배열의 메모리 할당 ===\n");

// 배열은 힙에 저장
let arr1 = [1, 2, 3];
let arr2 = arr1; // 참조 복사

arr2.push(4);

console.log("arr1:", arr1); // [1, 2, 3, 4]
console.log("arr2:", arr2); // [1, 2, 3, 4]
console.log("배열도 참조 타입이므로 같은 배열을 가리킴\n");

console.log("=== 6. 독립적인 객체 만들기 ===\n");

let original = { name: "John", age: 30 };

// 얕은 복사 - 새 객체를 힙에 생성
let shallowCopy = { ...original };
shallowCopy.age = 25;

console.log("original:", original); // { name: "John", age: 30 }
console.log("shallowCopy:", shallowCopy); // { name: "John", age: 25 }
console.log("독립적인 객체가 됨\n");

console.log("=== 7. 중첩 객체의 참조 문제 ===\n");

let person1 = {
  name: "Alice",
  address: {
    city: "Seoul",
  },
};

// 얕은 복사는 중첩된 객체는 복사하지 않음
let person2 = { ...person1 };
person2.address.city = "Busan";

console.log("person1.address.city:", person1.address.city); // "Busan" (영향받음!)
console.log("person2.address.city:", person2.address.city); // "Busan"
console.log("중첩 객체는 여전히 같은 참조\n");

// 깊은 복사
let person3 = JSON.parse(JSON.stringify(person1));
person3.address.city = "Incheon";

console.log("person1.address.city:", person1.address.city); // "Busan"
console.log("person3.address.city:", person3.address.city); // "Incheon"
console.log("깊은 복사로 완전히 독립적인 객체 생성\n");

console.log("=== 8. 함수 인자 전달 ===\n");

// 원시 타입 전달 (Call by Value)
function changePrimitive(x) {
  x = 100;
  console.log("함수 내부 x:", x);
}

let num = 50;
changePrimitive(num);
console.log("함수 외부 num:", num); // 50 (변경 안 됨)
console.log();

// 참조 타입 전달 (Call by Reference)
function changeObject(obj) {
  obj.value = 100;
  console.log("함수 내부 obj.value:", obj.value);
}

let object = { value: 50 };
changeObject(object);
console.log("함수 외부 object.value:", object.value); // 100 (변경됨!)
console.log();

console.log("=== 9. 스택 오버플로우 예제 ===\n");

// 재귀 호출로 스택 오버플로우 발생
let callCount = 0;

function recursiveFunction() {
  callCount++;
  if (callCount > 10000) {
    console.log("재귀 호출 중단 (스택 오버플로우 방지)");
    return;
  }
  recursiveFunction();
}

try {
  recursiveFunction();
  console.log("총 호출 횟수:", callCount);
} catch (error) {
  console.log("에러 발생:", error.message);
}
console.log();

console.log("=== 10. 올바른 재귀 (종료 조건) ===\n");

function factorial(n) {
  // 종료 조건 (스택 오버플로우 방지)
  if (n <= 1) return 1;

  return n * factorial(n - 1);
}

console.log("5! =", factorial(5)); // 120
console.log("재귀 함수도 종료 조건이 있으면 안전\n");

console.log("=== 11. 가비지 컬렉션 대상 ===\n");

function createGarbage() {
  let tempObj = { data: "temporary" }; // 힙에 할당
  console.log("객체 생성:", tempObj);
  // 함수 종료 후 tempObj는 GC 대상
}

createGarbage();
console.log("함수 종료 후 tempObj는 접근 불가 → GC 대상\n");

console.log("=== 12. 참조 유지로 GC 방지 ===\n");

let globalRef;

function createPersistent() {
  let obj = { data: "persistent" };
  globalRef = obj; // 전역 변수가 참조 유지
  return obj;
}

let myObj = createPersistent();
console.log("전역 변수 참조:", globalRef);
console.log("함수 반환값:", myObj);
console.log("참조가 유지되어 GC 대상이 아님\n");

console.log("=== 13. 메모리 누수 예제 ===\n");

let leakyArray = [];

function memoryLeak() {
  for (let i = 0; i < 10; i++) {
    // 계속 힙에 객체 추가 (참조 유지)
    leakyArray.push({ data: new Array(1000).fill(i) });
  }
  console.log("배열 크기:", leakyArray.length);
}

memoryLeak();
console.log("leakyArray가 전역 변수라서 메모리 계속 점유\n");

console.log("=== 14. 메모리 해제 ===\n");

// 참조 제거로 GC 가능하게 만들기
leakyArray = null;
console.log("leakyArray를 null로 설정 → GC 가능");
console.log("현재 leakyArray:", leakyArray);
console.log();

console.log("=== 15. 클로저와 메모리 ===\n");

function createCounter() {
  let count = 0; // 힙에 저장 (클로저로 참조됨)

  return {
    increment: function () {
      count++;
      return count;
    },
    getCount: function () {
      return count;
    },
  };
}

const counter = createCounter();
console.log("count 증가:", counter.increment()); // 1
console.log("count 증가:", counter.increment()); // 2
console.log("현재 count:", counter.getCount()); // 2
console.log("클로저가 count를 참조하므로 GC 안 됨\n");

console.log("=== 실습 과제 ===\n");

console.log("1. 다음 코드의 메모리 위치를 설명하세요:");
console.log(`
let x = 10;              // 스택
let y = { value: 10 };   // 스택(참조), 힙(객체)
let z = [1, 2, 3];       // 스택(참조), 힙(배열)
`);

console.log("2. 메모리 누수를 방지하는 패턴:");
console.log(`
// ❌ 메모리 누수
setInterval(() => {
  globalArray.push(largeData);
}, 1000);

// ✅ 클린업 사용
const intervalId = setInterval(() => {
  process(data);
}, 1000);

// 필요없을 때 해제
clearInterval(intervalId);
`);

console.log("\n3. React에서의 메모리 최적화:");
console.log(`
// ❌ 매번 새 객체 생성 (힙 메모리 낭비)
<Child config={{ theme: 'dark' }} />

// ✅ 메모이제이션으로 재사용
const config = useMemo(() => ({ theme: 'dark' }), []);
<Child config={config} />
`);
