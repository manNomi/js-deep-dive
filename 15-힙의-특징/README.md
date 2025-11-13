# 15. 힙의 특징

## 📌 핵심 개념

**힙(Heap)**은 JavaScript 엔진에서 **객체, 배열, 함수 등 참조 타입 데이터를 저장**하는 메모리 영역입니다.

- **동적 메모리 할당**: 런타임에 크기가 결정됨
- **무작위 접근**: 메모리 주소를 통한 간접 접근
- **가비지 컬렉션**: 자동 메모리 관리 시스템

## 🎯 학습 목표

- [ ] 힙 메모리의 구조와 동작 원리 이해하기
- [ ] 가비지 컬렉션(GC) 알고리즘 파악하기
- [ ] 메모리 누수 패턴과 해결 방법 익히기
- [ ] React 애플리케이션의 메모리 최적화 방법 배우기

## 📖 상세 설명

### 1. 힙 메모리의 특징

#### 동적 메모리 할당

```javascript
// 객체 크기가 런타임에 결정됨
const user = {
  name: "John",
  age: 30,
  hobbies: ["reading", "coding"], // 배열도 힙에 저장
  address: {
    // 중첩 객체도 힙에 저장
    city: "Seoul",
    country: "Korea",
  },
};

// 객체에 속성 추가 가능 (동적 확장)
user.email = "john@example.com";
user.friends = ["Alice", "Bob"];
```

#### 무작위 접근 구조

```javascript
// 힙 메모리 내에서 객체들은 순서 없이 저장됨
const obj1 = { id: 1 };
const obj2 = { id: 2 };
const obj3 = { id: 3 };

// 각 객체는 독립적인 메모리 주소를 가짐
console.log(obj1); // 메모리 주소: 0x1234
console.log(obj2); // 메모리 주소: 0x5678
console.log(obj3); // 메모리 주소: 0x9ABC
```

### 2. 힙 메모리 구조

```
힙 메모리 영역
┌──────────────────────────────────────┐
│                                      │
│  Young Generation (새로운 객체)      │
│  ┌─────────────────────────────┐   │
│  │ Eden Space                  │   │
│  │ - 새로 생성된 객체          │   │
│  ├─────────────────────────────┤   │
│  │ Survivor Space (S0, S1)     │   │
│  │ - 한 번 이상 GC를 견딘 객체 │   │
│  └─────────────────────────────┘   │
│                                      │
│  Old Generation (오래된 객체)        │
│  ┌─────────────────────────────┐   │
│  │ Tenured Space               │   │
│  │ - 오랫동안 살아남은 객체    │   │
│  │ - Major GC 대상             │   │
│  └─────────────────────────────┘   │
│                                      │
└──────────────────────────────────────┘
```

### 3. 가비지 컬렉션 (Garbage Collection)

#### Mark and Sweep 알고리즘

**1. Mark 단계 (표시)**

```javascript
// 루트에서 도달 가능한 객체들을 표시
let obj1 = { name: "reachable" }; // 도달 가능 ✓
let obj2 = { name: "also reachable" }; // 도달 가능 ✓

function createTemp() {
  let temp = { name: "temporary" }; // 함수 종료 후 도달 불가 ✗
}
createTemp();
```

**2. Sweep 단계 (제거)**

```javascript
// 표시되지 않은 객체들을 메모리에서 제거
// temp 객체는 도달 불가하므로 GC가 메모리 회수
```

#### 세대별 가비지 컬렉션

**Minor GC (Young Generation)**

- 빈번하게 발생 (빠름)
- 새로 생성된 객체 중 사용되지 않는 것 정리

**Major GC (Old Generation)**

- 드물게 발생 (느림)
- 오래된 객체 중 사용되지 않는 것 정리
- "Stop the World" 현상 발생 가능

```javascript
// 단명 객체 (Minor GC 대상)
function processData() {
  const temp = { data: "temporary" }; // 함수 종료 후 바로 정리
  return temp.data;
}

// 장수 객체 (Old Generation으로 이동)
const globalConfig = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
}; // 애플리케이션 전체에서 사용
```

### 4. 메모리 누수 패턴

#### 패턴 1: 전역 변수

```javascript
// ❌ 메모리 누수
function createData() {
  // var 없이 선언하면 전역 변수가 됨
  leakyData = new Array(1000000).fill("data");
}

// ✅ 올바른 방법
function createData() {
  const data = new Array(1000000).fill("data");
  return data;
}
```

#### 패턴 2: 타이머와 콜백

```javascript
// ❌ 메모리 누수
function setupTimer() {
  const largeData = new Array(1000000);

  setInterval(() => {
    console.log(largeData[0]); // largeData가 계속 참조됨
  }, 1000);
}

// ✅ 올바른 방법
function setupTimer() {
  const largeData = new Array(1000000);

  const intervalId = setInterval(() => {
    console.log(largeData[0]);
  }, 1000);

  // 필요 없을 때 해제
  return () => clearInterval(intervalId);
}
```

#### 패턴 3: 클로저

```javascript
// ❌ 메모리 누수
function createClosure() {
  const largeData = new Array(1000000);

  return function () {
    // largeData를 사용하지 않아도 클로저가 참조 유지
    console.log("Hello");
  };
}

// ✅ 올바른 방법
function createClosure() {
  // 필요한 데이터만 참조
  const message = "Hello";

  return function () {
    console.log(message);
  };
}
```

#### 패턴 4: DOM 참조

```javascript
// ❌ 메모리 누수
const elements = [];

function addElement() {
  const div = document.createElement("div");
  document.body.appendChild(div);
  elements.push(div); // DOM에서 제거해도 참조 유지
}

function removeElement() {
  const div = elements.pop();
  document.body.removeChild(div); // DOM에서만 제거, 메모리에는 남음
}

// ✅ 올바른 방법
function removeElement() {
  const div = elements.pop();
  document.body.removeChild(div);
  // elements 배열에서도 제거되므로 GC 가능
}
```

### 5. 힙 메모리 크기와 한계

```javascript
// Node.js에서 힙 메모리 정보 확인
const used = process.memoryUsage();

console.log(`힙 전체 크기: ${Math.round(used.heapTotal / 1024 / 1024)} MB`);
console.log(`힙 사용량: ${Math.round(used.heapUsed / 1024 / 1024)} MB`);
console.log(`외부 메모리: ${Math.round(used.external / 1024 / 1024)} MB`);

// 힙 크기 제한 (기본값)
// 64비트: 약 1.4GB
// 32비트: 약 0.7GB
```

### 6. 메모리 할당 최적화

#### 객체 풀링 (Object Pooling)

```javascript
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
    this.pool.push(obj); // 풀에 반환
  }
}

// 사용 예
const particlePool = new ObjectPool(
  () => ({ x: 0, y: 0, vx: 0, vy: 0 }),
  (obj) => {
    obj.x = 0;
    obj.y = 0;
    obj.vx = 0;
    obj.vy = 0;
  }
);
```

## 💡 React와의 연결

### 1. 컴포넌트 메모리 관리

```javascript
function DataDisplay() {
  // ❌ 매 렌더링마다 새 객체 생성 (힙 부담)
  const config = { theme: "dark", size: "large" };

  // ✅ 메모이제이션으로 재사용
  const memoizedConfig = useMemo(() => ({ theme: "dark", size: "large" }), []);

  return <Display config={memoizedConfig} />;
}
```

### 2. useEffect 클린업

```javascript
function DataFetcher() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController(); // 힙에 할당

    fetch("/api/data", { signal: controller.signal })
      .then((res) => res.json())
      .then(setData);

    // ✅ 클린업으로 메모리 누수 방지
    return () => {
      controller.abort(); // 참조 제거
    };
  }, []);

  return <div>{data.length} items</div>;
}
```

### 3. 대용량 리스트 최적화

```javascript
import { FixedSizeList } from "react-window";

function LargeList({ items }) {
  // ❌ 모든 항목을 렌더링 (힙 메모리 과다 사용)
  // return items.map(item => <Item key={item.id} {...item} />);

  // ✅ 가상화로 보이는 항목만 렌더링
  return (
    <FixedSizeList height={600} itemCount={items.length} itemSize={50}>
      {({ index, style }) => (
        <div style={style}>
          <Item {...items[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}
```

### 4. 이벤트 리스너 정리

```javascript
function ResizeObserver() {
  useEffect(() => {
    function handleResize() {
      console.log(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    // ✅ 클린업으로 리스너 제거
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div>Resize observer</div>;
}
```

### 5. 메모리 프로파일링

```javascript
// React DevTools Profiler로 메모리 사용 측정
import { Profiler } from "react";

function onRenderCallback(id, phase, actualDuration) {
  console.log(`${id} (${phase}) took ${actualDuration}ms`);

  // 메모리 사용량 확인
  if (performance.memory) {
    console.log(
      `힙 사용량: ${Math.round(
        performance.memory.usedJSHeapSize / 1024 / 1024
      )} MB`
    );
  }
}

function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      <MyComponent />
    </Profiler>
  );
}
```

## ✅ 학습 체크리스트

- [ ] 힙 메모리가 무엇인지 설명할 수 있나요?
- [ ] 가비지 컬렉션의 동작 원리를 이해하셨나요?
- [ ] 메모리 누수의 주요 패턴을 알고 계신가요?
- [ ] React에서 메모리 최적화 방법을 적용할 수 있나요?
- [ ] useEffect 클린업의 중요성을 이해하셨나요?

## 🔍 실습 과제

1. 메모리 누수가 발생하는 타이머를 만들고, 클린업으로 해결해보세요.
2. 객체 풀링 패턴을 구현하여 GC 부담을 줄여보세요.
3. React 컴포넌트에서 useMemo를 활용해 불필요한 객체 생성을 방지해보세요.

## 📚 더 공부하기

- [V8 엔진의 가비지 컬렉션](https://v8.dev/blog/trash-talk)
- [MDN - Memory Management](https://developer.mozilla.org/ko/docs/Web/JavaScript/Memory_Management)
- [JavaScript 메모리 누수 방지](https://javascript.info/garbage-collection)
- [React 성능 최적화](https://react.dev/learn/react-compiler)
