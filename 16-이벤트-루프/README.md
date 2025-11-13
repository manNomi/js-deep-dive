# 16. 이벤트 루프

## 📌 핵심 개념

**이벤트 루프(Event Loop)**는 JavaScript의 **비동기 처리 메커니즘**의 핵심입니다.

- **콜 스택**: 현재 실행 중인 함수
- **태스크 큐**: 비동기 콜백 대기
- **마이크로태스크 큐**: Promise 등 우선순위 높은 작업
- **이벤트 루프**: 큐의 작업을 콜 스택으로 이동

## 🎯 학습 목표

- [ ] 이벤트 루프의 동작 원리 이해하기
- [ ] 콜 스택, 태스크 큐, 마이크로태스크 큐의 차이 파악하기
- [ ] 비동기 작업의 실행 순서 예측하기
- [ ] React에서 이벤트 루프를 활용한 최적화 방법 익히기

## 📖 상세 설명

### 1. 이벤트 루프 구조

```
┌───────────────────────────┐
│      Call Stack           │  ← 현재 실행 중인 함수
│  (동기 코드 실행)         │
└───────────────────────────┘
           ↑
           │
┌──────────┴────────────────┐
│     Event Loop            │  ← 큐를 감시하며 스택으로 이동
└───────────────────────────┘
           ↑
    ┌──────┴──────┐
    │             │
┌───┴────┐  ┌────┴──────────┐
│Microtask│  │ Task Queue    │
│ Queue   │  │(Macrotask Q.) │
│(우선순위│  │               │
│  높음)  │  │ setTimeout    │
│         │  │ setInterval   │
│Promise  │  │ I/O           │
│queueMic.│  │ UI Rendering  │
└─────────┘  └───────────────┘
```

### 2. 실행 순서

**우선순위:**

1. **동기 코드** (콜 스택)
2. **마이크로태스크** (Promise, queueMicrotask)
3. **렌더링** (브라우저)
4. **매크로태스크** (setTimeout, setInterval)

```javascript
console.log("1. 동기 코드 시작");

setTimeout(() => {
  console.log("4. setTimeout (매크로태스크)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (마이크로태스크)");
});

console.log("2. 동기 코드 끝");

// 출력 순서:
// 1. 동기 코드 시작
// 2. 동기 코드 끝
// 3. Promise (마이크로태스크)
// 4. setTimeout (매크로태스크)
```

### 3. 콜 스택 (Call Stack)

**LIFO(Last In First Out) 구조**

```javascript
function first() {
  console.log("첫 번째 함수");
  second();
  console.log("첫 번째 함수 끝");
}

function second() {
  console.log("두 번째 함수");
  third();
  console.log("두 번째 함수 끝");
}

function third() {
  console.log("세 번째 함수");
}

first();

// 콜 스택 변화:
// [first] → [first, second] → [first, second, third]
// → [first, second] → [first] → []
```

### 4. 태스크 큐 (Task Queue / Macrotask Queue)

**대표적인 매크로태스크:**

- `setTimeout`
- `setInterval`
- `setImmediate` (Node.js)
- I/O 작업
- UI 렌더링

```javascript
console.log("시작");

setTimeout(() => {
  console.log("타임아웃 1");
}, 0);

setTimeout(() => {
  console.log("타임아웃 2");
}, 0);

console.log("끝");

// 출력:
// 시작
// 끝
// 타임아웃 1
// 타임아웃 2
```

### 5. 마이크로태스크 큐 (Microtask Queue)

**대표적인 마이크로태스크:**

- `Promise.then/catch/finally`
- `queueMicrotask()`
- `MutationObserver`
- `process.nextTick()` (Node.js)

```javascript
console.log("시작");

setTimeout(() => {
  console.log("매크로태스크");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("마이크로태스크 1");
  })
  .then(() => {
    console.log("마이크로태스크 2");
  });

console.log("끝");

// 출력:
// 시작
// 끝
// 마이크로태스크 1
// 마이크로태스크 2
// 매크로태스크
```

### 6. 복잡한 실행 순서

```javascript
console.log("1");

setTimeout(() => {
  console.log("2");
  Promise.resolve().then(() => {
    console.log("3");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("4");
  setTimeout(() => {
    console.log("5");
  }, 0);
});

console.log("6");

// 출력 순서:
// 1 (동기)
// 6 (동기)
// 4 (마이크로태스크)
// 2 (매크로태스크)
// 3 (마이크로태스크 - setTimeout 내부)
// 5 (매크로태스크)
```

### 7. 이벤트 루프 블로킹

```javascript
// ❌ 블로킹 코드 (이벤트 루프 차단)
function blockingTask() {
  const start = Date.now();
  while (Date.now() - start < 3000) {
    // 3초 동안 블로킹
  }
  console.log("블로킹 작업 완료");
}

console.log("시작");
blockingTask(); // 이벤트 루프가 3초간 멈춤
console.log("끝");

// ✅ 비블로킹 코드
function nonBlockingTask() {
  console.log("비동기 작업 시작");

  setTimeout(() => {
    console.log("비동기 작업 완료");
  }, 3000);
}

console.log("시작");
nonBlockingTask(); // 이벤트 루프가 멈추지 않음
console.log("끝");
```

### 8. requestAnimationFrame

**렌더링 직전에 실행**

```javascript
console.log("1. 동기");

setTimeout(() => {
  console.log("4. setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("2. Promise");
});

requestAnimationFrame(() => {
  console.log("3. rAF (렌더링 전)");
});

// 브라우저 출력:
// 1. 동기
// 2. Promise
// 3. rAF (렌더링 전)
// 4. setTimeout
```

### 9. Node.js 이벤트 루프

**Node.js는 여러 단계(Phase)로 구성:**

```
   ┌───────────────────────────┐
┌─>│           timers          │  setTimeout, setInterval
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks     │  I/O 콜백
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       idle, prepare       │  내부 사용
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           poll            │  새로운 I/O 이벤트
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           check           │  setImmediate
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──│      close callbacks      │  close 이벤트
   └───────────────────────────┘
```

### 10. 브라우저 vs Node.js

```javascript
// 브라우저와 Node.js에서 다른 결과
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate")); // Node.js만

// Node.js: 순서가 보장되지 않음
// 브라우저: setImmediate가 없음 (에러)
```

## 💡 React와의 연결

### 1. State 배칭 (Batching)

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    // React 18+: 자동 배칭
    setCount((c) => c + 1); // 마이크로태스크 큐
    setCount((c) => c + 1); // 마이크로태스크 큐
    setCount((c) => c + 1); // 마이크로태스크 큐

    // 3번의 setState가 하나의 리렌더링으로 배칭됨
    console.log(count); // 아직 0 (비동기)
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

### 2. useEffect와 이벤트 루프

```javascript
function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("useEffect 실행");
    // 렌더링 후 비동기로 실행됨 (매크로태스크)
  }, [count]);

  console.log("렌더링");

  // 출력 순서:
  // 렌더링
  // useEffect 실행 (나중에)

  return <div>{count}</div>;
}
```

### 3. useLayoutEffect

```javascript
function Example() {
  useLayoutEffect(() => {
    console.log("useLayoutEffect");
    // 렌더링 직후, 페인팅 전 (동기)
  });

  useEffect(() => {
    console.log("useEffect");
    // 페인팅 후 (비동기)
  });

  console.log("렌더링");

  // 출력:
  // 렌더링
  // useLayoutEffect
  // (화면 업데이트)
  // useEffect
}
```

### 4. 이벤트 핸들러 최적화

```javascript
function SearchInput() {
  const [query, setQuery] = useState("");

  // ❌ 매 입력마다 API 호출
  function handleChange(e) {
    setQuery(e.target.value);
    fetchResults(e.target.value); // 과도한 호출
  }

  // ✅ 디바운싱으로 최적화
  const debouncedFetch = useMemo(
    () =>
      debounce((value) => {
        fetchResults(value);
      }, 300),
    []
  );

  function handleChangeOptimized(e) {
    setQuery(e.target.value);
    debouncedFetch(e.target.value); // 300ms 후 실행
  }

  return <input value={query} onChange={handleChangeOptimized} />;
}
```

### 5. 애니메이션 최적화

```javascript
function AnimatedComponent() {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    let animationFrameId;

    function animate() {
      setPosition((p) => p + 1);

      // requestAnimationFrame 사용 (60fps)
      animationFrameId = requestAnimationFrame(animate);
    }

    animationFrameId = requestAnimationFrame(animate);

    // 클린업
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <div style={{ transform: `translateX(${position}px)` }} />;
}
```

## ✅ 학습 체크리스트

- [ ] 이벤트 루프의 동작 원리를 설명할 수 있나요?
- [ ] 마이크로태스크와 매크로태스크의 차이를 아시나요?
- [ ] 비동기 코드의 실행 순서를 예측할 수 있나요?
- [ ] React의 배칭 메커니즘을 이해하셨나요?
- [ ] useEffect와 useLayoutEffect의 차이를 아시나요?

## 🔍 실습 과제

1. setTimeout과 Promise의 실행 순서를 예측하는 복잡한 예제를 만들어보세요.
2. React에서 디바운싱을 구현하여 API 호출을 최적화해보세요.
3. requestAnimationFrame을 사용해 부드러운 애니메이션을 만들어보세요.

## 📚 더 공부하기

- [MDN - Event Loop](https://developer.mozilla.org/ko/docs/Web/JavaScript/EventLoop)
- [JavaScript.info - 이벤트 루프](https://ko.javascript.info/event-loop)
- [Jake Archibald - 이벤트 루프 시각화](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [React 18 - Automatic Batching](https://react.dev/blog/2022/03/29/react-v18#new-feature-automatic-batching)
