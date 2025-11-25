# 18. 이벤트 루프의 순서

## 📌 핵심 개념

**이벤트 루프의 실행 순서**는 JavaScript 비동기 처리의 핵심입니다. 작업들이 어떤 순서로 실행되는지 정확히 이해해야 합니다.

- **동기 코드**: 즉시 실행
- **마이크로태스크**: Promise, queueMicrotask (최우선)
- **렌더링**: requestAnimationFrame (브라우저)
- **매크로태스크**: setTimeout, setInterval

## 🎯 학습 목표

- [ ] 이벤트 루프의 정확한 실행 순서 이해하기
- [ ] 마이크로태스크와 매크로태스크의 우선순위 파악하기
- [ ] 복잡한 비동기 코드의 실행 순서 예측하기
- [ ] React에서 실행 순서가 미치는 영향 이해하기

## 📖 상세 설명

### 1. 기본 실행 순서

**우선순위 (높은 순서대로):**

```
1. 동기 코드 (Call Stack)
   ↓
2. 마이크로태스크 큐 (Microtask Queue)
   - Promise.then/catch/finally
   - queueMicrotask()
   - MutationObserver
   ↓
3. 렌더링 (브라우저)
   - requestAnimationFrame
   - 렌더링 파이프라인
   ↓
4. 매크로태스크 큐 (Macrotask Queue)
   - setTimeout
   - setInterval
   - I/O 작업
```

### 2. 마이크로태스크의 우선순위

**마이크로태스크는 매크로태스크보다 항상 먼저 실행됩니다.**

```javascript
console.log("1. 동기 코드");

setTimeout(() => {
  console.log("4. setTimeout (매크로태스크)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (마이크로태스크)");
});

console.log("2. 동기 코드");

// 출력 순서:
// 1. 동기 코드
// 2. 동기 코드
// 3. Promise (마이크로태스크)
// 4. setTimeout (매크로태스크)
```

### 3. 마이크로태스크 체이닝

**마이크로태스크는 모두 소진될 때까지 실행됩니다.**

```javascript
console.log("시작");

setTimeout(() => {
  console.log("매크로태스크");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("마이크로태스크 1");
    return Promise.resolve();
  })
  .then(() => {
    console.log("마이크로태스크 2");
    return Promise.resolve();
  })
  .then(() => {
    console.log("마이크로태스크 3");
  });

console.log("끝");

// 출력:
// 시작
// 끝
// 마이크로태스크 1
// 마이크로태스크 2
// 마이크로태스크 3
// 매크로태스크
```

### 4. 중첩된 비동기 작업

**매크로태스크 내부에서 생성된 마이크로태스크도 우선 실행됩니다.**

```javascript
console.log("1");

setTimeout(() => {
  console.log("2");
  Promise.resolve().then(() => {
    console.log("3");
  });
  console.log("4");
}, 0);

Promise.resolve().then(() => {
  console.log("5");
});

console.log("6");

// 출력 순서:
// 1 (동기)
// 6 (동기)
// 5 (마이크로태스크)
// 2 (매크로태스크 시작)
// 4 (매크로태스크 내부 동기)
// 3 (매크로태스크 내부 마이크로태스크)
```

### 5. 복잡한 실행 순서 예제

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
// 3 (매크로태스크 내부 마이크로태스크)
// 5 (매크로태스크)
```

### 6. queueMicrotask vs Promise

**둘 다 마이크로태스크이지만, 등록 순서대로 실행됩니다.**

```javascript
console.log("시작");

setTimeout(() => console.log("setTimeout"), 0);

queueMicrotask(() => {
  console.log("queueMicrotask");
});

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("끝");

// 출력:
// 시작
// 끝
// queueMicrotask (먼저 등록)
// Promise (나중에 등록)
// setTimeout
```

### 7. async/await의 실행 순서

**async/await는 Promise를 기반으로 하므로 마이크로태스크로 처리됩니다.**

```javascript
async function asyncFunction() {
  console.log("async 함수 시작 (동기)");
  
  await Promise.resolve();
  console.log("await 이후 (마이크로태스크)");
  
  await Promise.resolve();
  console.log("두 번째 await 이후 (마이크로태스크)");
}

console.log("1");
asyncFunction();
console.log("2");

// 출력:
// 1
// async 함수 시작 (동기)
// 2
// await 이후 (마이크로태스크)
// 두 번째 await 이후 (마이크로태스크)
```

### 8. requestAnimationFrame의 위치

**requestAnimationFrame은 렌더링 직전에 실행됩니다.**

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

### 9. 이벤트 루프의 한 사이클

**이벤트 루프는 다음과 같은 순서로 한 사이클을 돕니다:**

```
1. Call Stack이 비어있는지 확인
   ↓
2. 마이크로태스크 큐 확인
   - 있으면 모두 실행 (큐가 비워질 때까지)
   ↓
3. 렌더링 (브라우저)
   - requestAnimationFrame 실행
   - 렌더링 파이프라인 실행
   ↓
4. 매크로태스크 큐 확인
   - 하나만 실행
   ↓
5. 다시 1번으로 돌아감
```

### 10. 실행 순서 퀴즈

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve()
  .then(() => console.log("C"))
  .then(() => console.log("D"));

console.log("E");

// 정답: A, E, C, D, B
```

## 💡 React와의 연결

### 1. State 업데이트 배칭

**React는 여러 state 업데이트를 마이크로태스크로 배칭합니다.**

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

### 2. useEffect의 실행 시점

**useEffect는 렌더링 후(매크로태스크)에 실행됩니다.**

```javascript
function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("useEffect 실행");
    // 렌더링 후 비동기로 실행됨
  }, [count]);

  console.log("렌더링");

  // 출력 순서:
  // 렌더링
  // useEffect 실행 (나중에)
  
  return <div>{count}</div>;
}
```

### 3. useLayoutEffect의 실행 시점

**useLayoutEffect는 렌더링 직후, 페인팅 전(동기)에 실행됩니다.**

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

### 4. 비동기 상태 업데이트

```javascript
function AsyncComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // 매크로태스크로 실행
    fetch("/api/data")
      .then((res) => res.json())
      .then((data) => {
        // 마이크로태스크로 실행
        setData(data);
      });
  }, []);

  // 렌더링은 마이크로태스크 이후에 실행됨
  return <div>{data ? data.name : "Loading..."}</div>;
}
```

## ✅ 학습 체크리스트

- [ ] 이벤트 루프의 실행 순서를 설명할 수 있나요?
- [ ] 마이크로태스크와 매크로태스크의 차이를 아시나요?
- [ ] 복잡한 비동기 코드의 실행 순서를 예측할 수 있나요?
- [ ] React의 useEffect와 useLayoutEffect의 실행 시점 차이를 이해하셨나요?

## 🔍 실습 과제

1. 다음 코드의 출력 순서를 예측하고 실행해보세요:
   ```javascript
   console.log('1');
   setTimeout(() => console.log('2'), 0);
   Promise.resolve().then(() => console.log('3'));
   console.log('4');
   ```

2. 중첩된 비동기 작업의 실행 순서를 예측하는 복잡한 예제를 만들어보세요.

3. React에서 useEffect와 useLayoutEffect의 실행 순서 차이를 확인해보세요.

## 📚 더 공부하기

- [MDN - Event Loop](https://developer.mozilla.org/ko/docs/Web/JavaScript/EventLoop)
- [JavaScript.info - 이벤트 루프](https://ko.javascript.info/event-loop)
- [Jake Archibald - 이벤트 루프 시각화](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [React - useEffect vs useLayoutEffect](https://react.dev/reference/react/useLayoutEffect)

