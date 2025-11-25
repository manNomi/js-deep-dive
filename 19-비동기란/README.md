# 19. 비동기란?

## 📌 핵심 개념

**비동기(Asynchronous)**는 코드가 순차적으로 실행되지 않고, 작업이 완료되기를 기다리지 않고 다음 코드를 실행하는 방식입니다.

- **동기(Synchronous)**: 코드가 순차적으로 실행, 이전 작업이 끝나야 다음 작업 시작
- **비동기(Asynchronous)**: 작업이 완료되기를 기다리지 않고 다음 코드 실행

## 🎯 학습 목표

- [ ] 동기와 비동기의 차이 이해하기
- [ ] JavaScript에서 비동기가 필요한 이유 파악하기
- [ ] 비동기 처리 방법의 발전 과정 이해하기
- [ ] React에서 비동기를 활용하는 방법 익히기

## 📖 상세 설명

### 1. 동기 vs 비동기

#### 동기 (Synchronous)

```javascript
// 동기 코드: 순차적으로 실행
console.log("1");
console.log("2");
console.log("3");

// 출력:
// 1
// 2
// 3
```

**특징:**
- 코드가 작성된 순서대로 실행
- 이전 작업이 완료되어야 다음 작업 시작
- 블로킹(Blocking): 긴 작업이 있으면 전체가 멈춤

#### 비동기 (Asynchronous)

```javascript
// 비동기 코드: 순서가 보장되지 않음
console.log("1");

setTimeout(() => {
  console.log("2");
}, 1000);

console.log("3");

// 출력:
// 1
// 3
// 2 (1초 후)
```

**특징:**
- 작업이 완료되기를 기다리지 않음
- 논블로킹(Non-blocking): 다른 작업을 계속 수행 가능
- 콜백, Promise, async/await로 처리

### 2. 왜 비동기가 필요한가?

#### 문제 상황: 동기 방식의 한계

```javascript
// ❌ 동기 방식 (블로킹)
function fetchData() {
  // 네트워크 요청 (3초 소요)
  const data = networkRequest(); // 3초 동안 대기
  console.log(data);
  console.log("다음 작업");
}

fetchData();
// 3초 동안 아무것도 할 수 없음!
```

#### 해결: 비동기 방식

```javascript
// ✅ 비동기 방식 (논블로킹)
function fetchData() {
  // 네트워크 요청 (3초 소요)
  networkRequest((data) => {
    console.log(data);
  });
  console.log("다음 작업"); // 즉시 실행
}

fetchData();
// 즉시 "다음 작업" 출력, 3초 후 데이터 출력
```

### 3. JavaScript의 단일 스레드 모델

**JavaScript는 단일 스레드(Single-threaded) 언어입니다.**

```
┌─────────────────────┐
│   JavaScript 엔진    │
│   (단일 스레드)      │
│                     │
│  ┌───────────────┐  │
│  │  Call Stack   │  │
│  └───────────────┘  │
└─────────────────────┘
         ↕
┌─────────────────────┐
│   Web APIs          │
│   (브라우저/Node.js) │
│                     │
│  - setTimeout       │
│  - fetch            │
│  - DOM events       │
└─────────────────────┘
```

**단일 스레드의 장점:**
- 동시성 문제(경쟁 조건, 데드락) 회피
- 간단한 메모리 모델
- 예측 가능한 실행 순서

**단일 스레드의 한계:**
- CPU 집약적 작업은 블로킹
- 긴 작업은 UI 멈춤

**해결책: 비동기 처리**
- I/O 작업은 비동기로 처리
- 이벤트 루프로 동시성 구현

### 4. 비동기 작업의 종류

#### 1) 타이머 (Timer)

```javascript
// setTimeout: 일정 시간 후 실행
setTimeout(() => {
  console.log("1초 후 실행");
}, 1000);

// setInterval: 일정 시간마다 반복
setInterval(() => {
  console.log("1초마다 실행");
}, 1000);
```

#### 2) 네트워크 요청 (Network Request)

```javascript
// fetch API
fetch("https://api.example.com/data")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });

// XMLHttpRequest
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://api.example.com/data");
xhr.onload = () => {
  console.log(xhr.response);
};
xhr.send();
```

#### 3) 파일 I/O (Node.js)

```javascript
// Node.js 파일 읽기
const fs = require("fs");

fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

#### 4) DOM 이벤트

```javascript
// 클릭 이벤트
button.addEventListener("click", () => {
  console.log("버튼 클릭됨");
});

// 사용자 입력
input.addEventListener("input", (e) => {
  console.log(e.target.value);
});
```

### 5. 비동기 처리 방법의 발전

#### 1단계: 콜백 (Callback)

```javascript
// 콜백 함수로 비동기 처리
function fetchData(callback) {
  setTimeout(() => {
    callback("데이터");
  }, 1000);
}

fetchData((data) => {
  console.log(data);
});
```

**문제점:**
- 콜백 지옥 (Callback Hell)
- 에러 처리 어려움
- 코드 가독성 저하

#### 2단계: Promise

```javascript
// Promise로 비동기 처리
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("데이터");
    }, 1000);
  });
}

fetchData()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });
```

**장점:**
- 체이닝으로 가독성 향상
- 에러 처리 용이
- 콜백 지옥 해결

#### 3단계: async/await

```javascript
// async/await로 비동기 처리
async function fetchData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

fetchData();
```

**장점:**
- 동기 코드처럼 보이는 비동기 코드
- 에러 처리 간단
- 가독성 최고

### 6. 비동기 패턴 비교

```javascript
// 콜백
fetchData1((data1) => {
  fetchData2(data1, (data2) => {
    fetchData3(data2, (data3) => {
      console.log(data3);
    });
  });
});

// Promise
fetchData1()
  .then((data1) => fetchData2(data1))
  .then((data2) => fetchData3(data2))
  .then((data3) => console.log(data3));

// async/await
async function process() {
  const data1 = await fetchData1();
  const data2 = await fetchData2(data1);
  const data3 = await fetchData3(data2);
  console.log(data3);
}
```

### 7. 비동기 에러 처리

#### 콜백 방식

```javascript
function fetchData(callback) {
  setTimeout(() => {
    try {
      const data = "데이터";
      callback(null, data); // 에러 우선 콜백
    } catch (error) {
      callback(error, null);
    }
  }, 1000);
}

fetchData((error, data) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log(data);
});
```

#### Promise 방식

```javascript
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const data = "데이터";
        resolve(data);
      } catch (error) {
        reject(error);
      }
    }, 1000);
  });
}

fetchData()
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

#### async/await 방식

```javascript
async function fetchData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

### 8. 병렬 처리 (Parallel Processing)

#### 순차 처리 (Sequential)

```javascript
// ❌ 순차 처리: 느림
async function sequential() {
  const data1 = await fetchData1(); // 1초
  const data2 = await fetchData2(); // 1초
  const data3 = await fetchData3(); // 1초
  // 총 3초 소요
}
```

#### 병렬 처리 (Parallel)

```javascript
// ✅ 병렬 처리: 빠름
async function parallel() {
  const [data1, data2, data3] = await Promise.all([
    fetchData1(), // 1초
    fetchData2(), // 1초
    fetchData3(), // 1초
  ]);
  // 총 1초 소요 (동시 실행)
}
```

### 9. 비동기와 동기 혼합

```javascript
// 동기 코드
console.log("1");

// 비동기 코드
setTimeout(() => {
  console.log("2");
}, 0);

// 동기 코드
console.log("3");

// 출력:
// 1
// 3
// 2
```

## 💡 React와의 연결

### 1. useEffect와 비동기

```javascript
function DataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // 비동기 데이터 가져오기
    async function fetchData() {
      const response = await fetch("/api/data");
      const json = await response.json();
      setData(json);
    }

    fetchData();
  }, []);

  return <div>{data ? data.name : "Loading..."}</div>;
}
```

### 2. 이벤트 핸들러와 비동기

```javascript
function ButtonComponent() {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await submitForm();
      alert("성공!");
    } catch (error) {
      alert("실패!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={handleClick} disabled={loading}>
      {loading ? "로딩 중..." : "제출"}
    </button>
  );
}
```

### 3. 커스텀 훅과 비동기

```javascript
function useAsyncData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(url);
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// 사용
function Component() {
  const { data, loading, error } = useAsyncData("/api/data");

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>에러 발생</div>;
  return <div>{data.name}</div>;
}
```

### 4. React Query와 비동기

```javascript
import { useQuery } from "@tanstack/react-query";

function DataComponent() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["data"],
    queryFn: async () => {
      const response = await fetch("/api/data");
      return response.json();
    },
  });

  if (isLoading) return <div>로딩 중...</div>;
  if (error) return <div>에러 발생</div>;
  return <div>{data.name}</div>;
}
```

## ✅ 학습 체크리스트

- [ ] 동기와 비동기의 차이를 설명할 수 있나요?
- [ ] JavaScript에서 비동기가 필요한 이유를 이해하셨나요?
- [ ] 콜백, Promise, async/await의 차이를 아시나요?
- [ ] React에서 비동기를 어떻게 활용하는지 아시나요?

## 🔍 실습 과제

1. 동기와 비동기 코드의 실행 순서 차이를 확인하는 예제를 만들어보세요.

2. 콜백, Promise, async/await로 같은 비동기 작업을 구현해보세요.

3. React에서 비동기 데이터를 가져와서 화면에 표시하는 컴포넌트를 만들어보세요.

## 📚 더 공부하기

- [MDN - 비동기 JavaScript](https://developer.mozilla.org/ko/docs/Learn/JavaScript/Asynchronous)
- [JavaScript.info - Promise](https://ko.javascript.info/promise-basics)
- [JavaScript.info - async/await](https://ko.javascript.info/async-await)
- [React - useEffect](https://react.dev/reference/react/useEffect)

