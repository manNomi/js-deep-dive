# 14. 힙과 스택의 비교

## 📌 핵심 개념

JavaScript 엔진은 **스택(Stack)**과 **힙(Heap)** 두 가지 주요 메모리 영역을 사용합니다.

- **스택(Stack)**: 원시 타입 값과 함수 실행 컨텍스트를 저장 (LIFO)
- **힙(Heap)**: 객체와 배열 등 참조 타입 데이터를 저장 (무작위 접근)

## 🎯 학습 목표

- [ ] 스택과 힙의 메모리 구조 차이 이해하기
- [ ] 각 메모리 영역에 저장되는 데이터 타입 구분하기
- [ ] 메모리 할당과 해제 방식의 차이점 파악하기
- [ ] React에서 발생하는 메모리 이슈 이해하기

## 📖 상세 설명

### 1. 스택(Stack) 메모리

**특징:**

- **LIFO(Last In First Out)** 구조
- **고정된 크기**의 메모리 공간
- **빠른 접근 속도** (직접 메모리 주소 접근)
- **자동 메모리 관리** (함수 종료 시 자동 해제)

**저장되는 데이터:**

```javascript
// 원시 타입
let num = 42; // 스택에 저장
let str = "hello"; // 스택에 저장
let bool = true; // 스택에 저장
let n = null; // 스택에 저장
let u = undefined; // 스택에 저장

// 참조 타입의 주소(포인터)
let obj = { name: "John" }; // 스택에는 힙 주소만 저장
```

**스택 프레임 구조:**

```
┌─────────────────────┐
│  Function Context   │ ← 현재 실행 중인 함수
├─────────────────────┤
│  Function Context   │
├─────────────────────┤
│  Global Context     │
└─────────────────────┘
```

### 2. 힙(Heap) 메모리

**특징:**

- **무작위 접근** 구조
- **동적 크기** 할당 가능
- **느린 접근 속도** (포인터를 통한 간접 접근)
- **가비지 컬렉션**을 통한 메모리 관리

**저장되는 데이터:**

```javascript
// 객체
const person = {
  name: "John",
  age: 30,
}; // 힙에 저장

// 배열
const arr = [1, 2, 3, 4, 5]; // 힙에 저장

// 함수
const func = function () {
  console.log("Hello");
}; // 힙에 저장
```

**힙 메모리 구조:**

```
┌──────────────────────────────┐
│  Object { name: "John" }     │
├──────────────────────────────┤
│  Array [1, 2, 3, 4, 5]       │
├──────────────────────────────┤
│  Function { ... }            │
└──────────────────────────────┘
```

### 3. 메모리 할당 비교

#### 원시 타입 할당 (스택)

```javascript
let a = 10;
let b = a; // 값이 복사됨

b = 20;
console.log(a); // 10 (영향 없음)
console.log(b); // 20
```

**메모리 상태:**

```
스택
┌──────┬──────┐
│  a   │  10  │
├──────┼──────┤
│  b   │  20  │
└──────┴──────┘
```

#### 참조 타입 할당 (힙)

```javascript
let obj1 = { value: 10 };
let obj2 = obj1; // 참조(주소)가 복사됨

obj2.value = 20;
console.log(obj1.value); // 20 (영향 받음!)
console.log(obj2.value); // 20
```

**메모리 상태:**

```
스택                힙
┌──────┬──────┐    ┌────────────────┐
│ obj1 │ 0x01 │───→│ { value: 20 }  │
├──────┼──────┤    └────────────────┘
│ obj2 │ 0x01 │───→ (같은 객체 참조)
└──────┴──────┘
```

### 4. 메모리 크기 제한

#### 스택 오버플로우

```javascript
// 재귀 호출로 스택 오버플로우 발생
function recursiveCall() {
  recursiveCall(); // 스택이 가득 차면 에러 발생
}

// recursiveCall();  // RangeError: Maximum call stack size exceeded
```

#### 힙 메모리 부족

```javascript
// 메모리 누수로 힙 메모리 고갈
let arr = [];
function memoryLeak() {
  for (let i = 0; i < 1000000; i++) {
    arr.push(new Array(1000).fill("data")); // 힙 메모리 계속 증가
  }
}
```

### 5. 가비지 컬렉션 (GC)

**스택 메모리:**

- 함수 실행 종료 시 **자동으로 해제**
- GC 불필요

**힙 메모리:**

- **Mark and Sweep** 알고리즘 사용
- 참조가 없는 객체를 찾아 메모리 해제

```javascript
function createObject() {
  let obj = { name: "Temp" }; // 힙에 할당
  return obj;
}

let myObj = createObject(); // 객체는 힙에 남아있음 (참조 유지)
myObj = null; // 참조 제거 → GC 대상이 됨
```

### 6. 성능 비교

| 특성        | 스택                | 힙                        |
| ----------- | ------------------- | ------------------------- |
| 접근 속도   | 빠름 (직접 접근)    | 느림 (간접 접근)          |
| 크기        | 제한적 (보통 1-2MB) | 크고 유연함               |
| 할당/해제   | 자동 (매우 빠름)    | GC 필요 (상대적으로 느림) |
| 데이터 구조 | LIFO                | 무작위                    |
| 저장 데이터 | 원시값, 참조주소    | 객체, 배열                |

## 💡 React와의 연결

### 1. State 메모리 위치

```javascript
function Counter() {
  // count 변수는 스택에, 숫자 값도 스택에 저장
  const [count, setCount] = useState(0);

  // user 변수는 스택에, 객체는 힙에 저장
  const [user, setUser] = useState({ name: "John" });

  return <div>{count}</div>;
}
```

### 2. Props 전달과 메모리

```javascript
// 원시 타입 props (스택에서 값 복사)
<Child count={10} />

// 객체 props (힙 주소 전달)
<Child user={{ name: "John" }} />  // 매 렌더링마다 새 객체 생성!
```

### 3. 메모리 최적화

```javascript
function Parent() {
  // ❌ 매 렌더링마다 힙에 새 객체 생성
  const config = { theme: "dark" };

  // ✅ 한 번만 힙에 생성 (참조 유지)
  const memoizedConfig = useMemo(() => ({ theme: "dark" }), []);

  return <Child config={memoizedConfig} />;
}
```

### 4. 메모리 누수 방지

```javascript
function DataFetcher() {
  useEffect(() => {
    const data = []; // 스택
    const timer = setInterval(() => {
      data.push(new Array(1000)); // 힙에 계속 추가 (메모리 누수!)
    }, 100);

    // ✅ 클린업으로 메모리 누수 방지
    return () => clearInterval(timer);
  }, []);
}
```

### 5. 리스트 렌더링 최적화

```javascript
function UserList({ users }) {
  // users 배열은 힙에 저장
  // 각 user 객체도 힙에 저장

  return (
    <ul>
      {users.map((user) => (
        // ✅ key로 같은 객체 재사용 (메모리 효율적)
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

## ✅ 학습 체크리스트

- [ ] 스택과 힙의 기본 차이를 설명할 수 있나요?
- [ ] 원시 타입과 참조 타입이 어디에 저장되는지 아시나요?
- [ ] 스택 오버플로우가 왜 발생하는지 이해하셨나요?
- [ ] 가비지 컬렉션이 무엇인지 설명할 수 있나요?
- [ ] React에서 메모리 누수를 방지하는 방법을 아시나요?

## 🔍 실습 과제

1. 스택 오버플로우를 발생시키는 재귀 함수를 작성하고, 이를 방지하는 코드로 수정해보세요.
2. 메모리 누수가 발생하는 React 컴포넌트를 만들고, useEffect 클린업으로 해결해보세요.
3. useMemo를 사용해 불필요한 객체 재생성을 방지하는 예제를 만들어보세요.

## 📚 더 공부하기

- [MDN - Memory Management](https://developer.mozilla.org/ko/docs/Web/JavaScript/Memory_Management)
- [JavaScript.info - 가비지 컬렉션](https://ko.javascript.info/garbage-collection)
- [V8 엔진의 메모리 관리](https://v8.dev/blog/trash-talk)
- [React 메모리 누수 방지하기](https://react.dev/learn/removing-effect-dependencies#removing-unnecessary-object-dependencies)
