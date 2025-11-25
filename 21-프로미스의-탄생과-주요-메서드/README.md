# 21. 프로미스의 탄생과 주요 메서드

## 📌 핵심 개념

**Promise(프로미스)**는 비동기 작업의 최종 완료 또는 실패를 나타내는 객체입니다. 콜백 지옥을 해결하고 비동기 코드를 더 읽기 쉽게 만들어줍니다.

- **Promise**: 비동기 작업의 결과를 나타내는 객체
- **상태**: pending(대기), fulfilled(이행), rejected(거부)
- **주요 메서드**: then, catch, finally, all, race, allSettled, any

## 🎯 학습 목표

- [ ] Promise의 탄생 배경과 필요성 이해하기
- [ ] Promise의 상태와 동작 원리 파악하기
- [ ] Promise의 주요 메서드 활용하기
- [ ] React에서 Promise를 활용하는 방법 익히기

## 📖 상세 설명

### 1. Promise의 탄생 배경

#### 콜백 지옥의 문제

```javascript
// ❌ 콜백 지옥
getData((data1) => {
  processData1(data1, (data2) => {
    processData2(data2, (data3) => {
      processData3(data3, (data4) => {
        console.log("최종 결과:", data4);
      });
    });
  });
});
```

**문제점:**
- 코드 가독성 저하
- 에러 처리 어려움
- 디버깅 어려움
- 유지보수 어려움

#### Promise의 해결

```javascript
// ✅ Promise로 개선
getData()
  .then((data1) => processData1(data1))
  .then((data2) => processData2(data2))
  .then((data3) => processData3(data3))
  .then((data4) => console.log("최종 결과:", data4))
  .catch((error) => console.error("에러:", error));
```

**장점:**
- 가독성 향상
- 에러 처리 용이
- 체이닝 가능
- 병렬 처리 용이

### 2. Promise란?

**Promise는 비동기 작업의 최종 완료 또는 실패를 나타내는 객체입니다.**

```javascript
const promise = new Promise((resolve, reject) => {
  // 비동기 작업
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("성공!");
    } else {
      reject(new Error("실패!"));
    }
  }, 1000);
});

promise
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

### 3. Promise의 상태

**Promise는 3가지 상태를 가집니다:**

```
pending (대기)
  ↓
fulfilled (이행) 또는 rejected (거부)
```

#### 1) pending (대기)

```javascript
const promise = new Promise((resolve, reject) => {
  // 아직 resolve나 reject가 호출되지 않음
  // pending 상태
});
```

#### 2) fulfilled (이행)

```javascript
const promise = new Promise((resolve, reject) => {
  resolve("성공!"); // fulfilled 상태로 변경
});
```

#### 3) rejected (거부)

```javascript
const promise = new Promise((resolve, reject) => {
  reject(new Error("실패!")); // rejected 상태로 변경
});
```

### 4. Promise 생성

#### 기본 생성

```javascript
const promise = new Promise((resolve, reject) => {
  // 비동기 작업
  setTimeout(() => {
    resolve("완료!");
  }, 1000);
});
```

#### 즉시 이행

```javascript
const promise = Promise.resolve("즉시 완료");
```

#### 즉시 거부

```javascript
const promise = Promise.reject(new Error("즉시 실패"));
```

### 5. Promise의 주요 메서드

#### 1) then()

**성공 시 호출되는 콜백을 등록합니다.**

```javascript
promise.then(
  (value) => {
    // 성공 시 실행
    console.log(value);
  },
  (error) => {
    // 실패 시 실행 (선택적)
    console.error(error);
  }
);
```

#### 2) catch()

**실패 시 호출되는 콜백을 등록합니다.**

```javascript
promise
  .then((value) => console.log(value))
  .catch((error) => console.error(error));
```

#### 3) finally()

**성공/실패 여부와 관계없이 항상 실행됩니다.**

```javascript
promise
  .then((value) => console.log(value))
  .catch((error) => console.error(error))
  .finally(() => {
    console.log("항상 실행");
  });
```

### 6. Promise 체이닝

**여러 비동기 작업을 순차적으로 실행합니다.**

```javascript
fetchUser(1)
  .then((user) => {
    console.log("사용자:", user);
    return fetchPosts(user.id);
  })
  .then((posts) => {
    console.log("포스트:", posts);
    return fetchComments(posts[0].id);
  })
  .then((comments) => {
    console.log("댓글:", comments);
  })
  .catch((error) => {
    console.error("에러:", error);
  });
```

### 7. Promise.all()

**여러 Promise를 병렬로 실행하고 모두 완료될 때까지 기다립니다.**

```javascript
const promise1 = fetchData1();
const promise2 = fetchData2();
const promise3 = fetchData3();

Promise.all([promise1, promise2, promise3])
  .then((results) => {
    console.log("모든 작업 완료:", results);
    // results = [data1, data2, data3]
  })
  .catch((error) => {
    console.error("하나라도 실패:", error);
  });
```

**특징:**
- 모든 Promise가 성공해야 then 실행
- 하나라도 실패하면 catch 실행
- 결과는 입력 순서대로 반환

### 8. Promise.race()

**여러 Promise 중 가장 먼저 완료된 것을 반환합니다.**

```javascript
const promise1 = fetchData1(); // 1초
const promise2 = fetchData2(); // 2초
const promise3 = fetchData3(); // 3초

Promise.race([promise1, promise2, promise3])
  .then((result) => {
    console.log("가장 빠른 결과:", result);
    // promise1의 결과만 반환
  })
  .catch((error) => {
    console.error("에러:", error);
  });
```

**특징:**
- 가장 먼저 완료된 Promise의 결과 반환
- 성공/실패 여부와 관계없이 첫 번째 결과 사용

#### 에러 처리 엣지 케이스

**1. 먼저 끝난 것이 에러인 경우:**
```javascript
const fastError = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("빠른 에러")), 50)
);
const slowSuccess = new Promise((resolve) =>
  setTimeout(() => resolve("느린 성공"), 200)
);

Promise.race([fastError, slowSuccess])
  .then((result) => console.log("성공:", result))
  .catch((error) => {
    console.log("catch 처리됨:", error.message);
    // → 먼저 끝난 에러가 catch로 처리됩니다
  });
```

**2. 나중에 끝난 것이 에러인 경우:**
```javascript
const fastSuccess = new Promise((resolve) =>
  setTimeout(() => resolve("빠른 성공"), 50)
);
const slowError = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("느린 에러")), 200)
);

Promise.race([fastSuccess, slowError])
  .then((result) => {
    console.log("성공:", result);
    // → 먼저 끝난 성공이 처리되고, 나중 에러는 무시됩니다
  })
  .catch((error) => {
    // 이 catch는 실행되지 않음
  });
```

**3. 모두 에러인 경우:**
```javascript
const error1 = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("에러1")), 50)
);
const error2 = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("에러2")), 100)
);

Promise.race([error1, error2])
  .then((result) => console.log("성공:", result))
  .catch((error) => {
    console.log("catch 처리됨:", error.message);
    // → 가장 먼저 끝난 에러만 catch로 처리됩니다
  });
```

**4. 동시에 완료되는 경우 (에러 우선):**
```javascript
const simultaneousError = Promise.reject(new Error("동시 에러"));
const simultaneousSuccess = Promise.resolve("동시 성공");

Promise.race([simultaneousError, simultaneousSuccess])
  .then((result) => console.log("성공:", result))
  .catch((error) => {
    console.log("catch 처리됨:", error.message);
    // → reject는 resolve보다 먼저 처리됩니다
  });
```

**핵심 정리:**
- **먼저 끝난 것이 에러면** → `catch()`로 처리됨
- **나중에 끝난 것이 에러면** → 무시됨 (이미 먼저 완료된 것이 처리되었으므로)
- **모두 에러면** → 가장 먼저 끝난 에러만 `catch()`로 처리됨
- **동시 완료 시** → `reject`가 `resolve`보다 우선 처리됨

### 9. Promise.allSettled()

**모든 Promise가 완료될 때까지 기다립니다 (성공/실패 무관).**

```javascript
const promise1 = fetchData1(); // 성공
const promise2 = fetchData2(); // 실패
const promise3 = fetchData3(); // 성공

Promise.allSettled([promise1, promise2, promise3])
  .then((results) => {
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        console.log(`Promise ${index + 1} 성공:`, result.value);
      } else {
        console.log(`Promise ${index + 1} 실패:`, result.reason);
      }
    });
  });
```

**특징:**
- 모든 Promise가 완료될 때까지 기다림
- 성공/실패 여부와 관계없이 모든 결과 반환
- 각 결과는 `{ status, value/reason }` 형태

### 10. Promise.any()

**여러 Promise 중 하나라도 성공하면 그 결과를 반환합니다.**

```javascript
const promise1 = fetchData1(); // 실패
const promise2 = fetchData2(); // 성공
const promise3 = fetchData3(); // 실패

Promise.any([promise1, promise2, promise3])
  .then((result) => {
    console.log("성공한 결과:", result);
    // promise2의 결과 반환
  })
  .catch((error) => {
    console.error("모두 실패:", error);
  });
```

**특징:**
- 하나라도 성공하면 그 결과 반환
- 모두 실패하면 AggregateError 발생

### 11. Promise와 async/await

**async/await는 Promise의 문법적 설탕(Syntactic Sugar)입니다.**

```javascript
// Promise
function fetchData() {
  return fetch("/api/data")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      console.error(error);
    });
}

// async/await
async function fetchData() {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

### 12. Promise 에러 처리

#### catch() 사용

```javascript
promise
  .then((value) => console.log(value))
  .catch((error) => console.error(error));
```

#### then()의 두 번째 인자 사용

```javascript
promise.then(
  (value) => console.log(value),
  (error) => console.error(error)
);
```

#### async/await의 try-catch

```javascript
async function fetchData() {
  try {
    const data = await promise;
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

### 13. Promise 패턴

#### 지연 실행 (Lazy Promise)

```javascript
function createLazyPromise() {
  return new Promise((resolve) => {
    console.log("Promise 생성됨");
    setTimeout(() => {
      resolve("완료");
    }, 1000);
  });
}

// Promise는 생성 시점에 실행됨
const promise = createLazyPromise();
```

#### 재시도 패턴

```javascript
function retry(fn, maxAttempts = 3) {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    function attempt() {
      attempts++;
      fn()
        .then(resolve)
        .catch((error) => {
          if (attempts >= maxAttempts) {
            reject(error);
          } else {
            attempt();
          }
        });
    }

    attempt();
  });
}
```

#### 타임아웃 패턴

```javascript
function withTimeout(promise, timeout) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("타임아웃")), timeout)
    ),
  ]);
}
```

## 💡 React와의 연결

### 1. useEffect와 Promise

```javascript
function DataComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/data")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>에러 발생</div>;
  return <div>{data.name}</div>;
}
```

### 2. 여러 데이터 병렬 로딩

```javascript
function MultiDataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/users").then((res) => res.json()),
      fetch("/api/posts").then((res) => res.json()),
      fetch("/api/comments").then((res) => res.json()),
    ])
      .then(([users, posts, comments]) => {
        setData({ users, posts, comments });
      })
      .catch((error) => {
        console.error("에러:", error);
      });
  }, []);

  if (!data) return <div>로딩 중...</div>;
  return (
    <div>
      <div>사용자: {data.users.length}명</div>
      <div>포스트: {data.posts.length}개</div>
      <div>댓글: {data.comments.length}개</div>
    </div>
  );
}
```

### 3. 커스텀 훅과 Promise

```javascript
function usePromise(promiseFactory, deps) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    promiseFactory()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, deps);

  return { data, loading, error };
}

// 사용
function Component() {
  const { data, loading, error } = usePromise(
    () => fetch("/api/data").then((res) => res.json()),
    []
  );

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>에러 발생</div>;
  return <div>{data.name}</div>;
}
```

### 4. React Query와 Promise

```javascript
import { useQuery } from "@tanstack/react-query";

function DataComponent() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["data"],
    queryFn: () =>
      fetch("/api/data")
        .then((res) => res.json())
        .then((data) => data),
  });

  if (isLoading) return <div>로딩 중...</div>;
  if (error) return <div>에러 발생</div>;
  return <div>{data.name}</div>;
}
```

## ✅ 학습 체크리스트

- [ ] Promise의 탄생 배경을 이해하셨나요?
- [ ] Promise의 3가지 상태를 설명할 수 있나요?
- [ ] Promise.all, race, allSettled, any의 차이를 아시나요?
- [ ] React에서 Promise를 어떻게 활용하는지 아시나요?

## 🔍 실습 과제

1. 콜백을 Promise로 변환하는 연습을 해보세요.

2. Promise.all, race, allSettled, any를 각각 사용하는 예제를 만들어보세요.

3. React에서 여러 API를 병렬로 호출하는 컴포넌트를 만들어보세요.

## 📚 더 공부하기

- [MDN - Promise](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [JavaScript.info - Promise](https://ko.javascript.info/promise-basics)
- [JavaScript.info - Promise 체이닝](https://ko.javascript.info/promise-chaining)
- [JavaScript.info - Promise API](https://ko.javascript.info/promise-api)

