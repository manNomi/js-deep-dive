# 20. 콜백과 콜백 지옥

## 📌 핵심 개념

**콜백(Callback)**은 함수의 인자로 전달되어 나중에 호출되는 함수입니다. 비동기 작업을 처리하는 기본적인 방법이지만, 중첩이 깊어지면 **콜백 지옥(Callback Hell)**이 발생합니다.

- **콜백**: 함수의 인자로 전달되는 함수
- **콜백 지옥**: 콜백이 중첩되어 코드가 복잡해지는 현상
- **해결책**: Promise, async/await 사용

## 🎯 학습 목표

- [ ] 콜백의 개념과 사용법 이해하기
- [ ] 콜백 지옥의 문제점 파악하기
- [ ] 콜백 지옥을 해결하는 방법 익히기
- [ ] React에서 콜백을 활용하는 방법 이해하기

## 📖 상세 설명

### 1. 콜백이란?

**콜백(Callback)**은 다른 함수의 인자로 전달되어 특정 시점에 호출되는 함수입니다.

```javascript
// 동기 콜백
function greet(name, callback) {
  console.log(`안녕하세요, ${name}님!`);
  callback(); // 콜백 호출
}

greet("홍길동", () => {
  console.log("인사 완료");
});

// 출력:
// 안녕하세요, 홍길동님!
// 인사 완료
```

### 2. 비동기 콜백

**비동기 작업에서 콜백은 작업 완료 후 호출됩니다.**

```javascript
// 비동기 콜백
function fetchData(callback) {
  setTimeout(() => {
    const data = "데이터";
    callback(data); // 비동기 작업 완료 후 호출
  }, 1000);
}

fetchData((data) => {
  console.log("받은 데이터:", data);
});

console.log("다음 작업"); // 먼저 실행됨

// 출력:
// 다음 작업
// 받은 데이터: 데이터 (1초 후)
```

### 3. 콜백의 일반적인 사용 예

#### 1) 타이머

```javascript
setTimeout(() => {
  console.log("1초 후 실행");
}, 1000);

setInterval(() => {
  console.log("1초마다 실행");
}, 1000);
```

#### 2) 이벤트 리스너

```javascript
button.addEventListener("click", () => {
  console.log("버튼 클릭됨");
});

input.addEventListener("input", (e) => {
  console.log("입력값:", e.target.value);
});
```

#### 3) 배열 메서드

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((num) => {
  console.log(num);
});

const doubled = numbers.map((num) => num * 2);
const filtered = numbers.filter((num) => num > 3);
```

#### 4) Node.js 파일 I/O

```javascript
const fs = require("fs");

fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) {
    console.error("에러:", err);
    return;
  }
  console.log("파일 내용:", data);
});
```

### 4. 콜백 지옥 (Callback Hell)

**콜백이 중첩되어 코드가 복잡해지는 현상을 콜백 지옥이라고 합니다.**

#### 문제 예시

```javascript
// ❌ 콜백 지옥
getData((data1) => {
  processData1(data1, (data2) => {
    processData2(data2, (data3) => {
      processData3(data3, (data4) => {
        processData4(data4, (data5) => {
          console.log("최종 결과:", data5);
        });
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

### 5. 콜백 지옥의 실제 예제

```javascript
// 사용자 정보 가져오기 → 포스트 가져오기 → 댓글 가져오기
getUser(1, (user) => {
  console.log("사용자:", user);
  
  getPosts(user.id, (posts) => {
    console.log("포스트:", posts);
    
    getComments(posts[0].id, (comments) => {
      console.log("댓글:", comments);
      
      getLikes(comments[0].id, (likes) => {
        console.log("좋아요:", likes);
        
        // 더 깊게 중첩...
      });
    });
  });
});
```

### 6. 콜백 지옥 해결 방법

#### 방법 1: 함수 분리

```javascript
// ✅ 함수 분리로 가독성 향상
function handleUser(user) {
  console.log("사용자:", user);
  getPosts(user.id, handlePosts);
}

function handlePosts(posts) {
  console.log("포스트:", posts);
  getComments(posts[0].id, handleComments);
}

function handleComments(comments) {
  console.log("댓글:", comments);
  getLikes(comments[0].id, handleLikes);
}

function handleLikes(likes) {
  console.log("좋아요:", likes);
}

getUser(1, handleUser);
```

#### 방법 2: Promise 사용

```javascript
// ✅ Promise로 콜백 지옥 해결
getUser(1)
  .then((user) => {
    console.log("사용자:", user);
    return getPosts(user.id);
  })
  .then((posts) => {
    console.log("포스트:", posts);
    return getComments(posts[0].id);
  })
  .then((comments) => {
    console.log("댓글:", comments);
    return getLikes(comments[0].id);
  })
  .then((likes) => {
    console.log("좋아요:", likes);
  })
  .catch((error) => {
    console.error("에러:", error);
  });
```

#### 방법 3: async/await 사용

```javascript
// ✅ async/await로 콜백 지옥 해결
async function loadData() {
  try {
    const user = await getUser(1);
    console.log("사용자:", user);
    
    const posts = await getPosts(user.id);
    console.log("포스트:", posts);
    
    const comments = await getComments(posts[0].id);
    console.log("댓글:", comments);
    
    const likes = await getLikes(comments[0].id);
    console.log("좋아요:", likes);
  } catch (error) {
    console.error("에러:", error);
  }
}

loadData();
```

### 7. 에러 우선 콜백 (Error-First Callback)

**Node.js 스타일의 에러 처리 패턴입니다.**

```javascript
function fetchData(callback) {
  setTimeout(() => {
    const error = null; // 또는 new Error("에러 발생");
    const data = "데이터";
    
    // 첫 번째 인자는 에러, 두 번째 인자는 데이터
    callback(error, data);
  }, 1000);
}

fetchData((error, data) => {
  if (error) {
    console.error("에러:", error);
    return;
  }
  console.log("데이터:", data);
});
```

**패턴:**
- 첫 번째 인자: 에러 객체 (에러가 없으면 `null`)
- 두 번째 인자: 데이터

### 8. 콜백의 장단점

#### 장점

- 간단한 비동기 처리
- 널리 사용되는 패턴
- 이벤트 기반 프로그래밍에 적합

#### 단점

- 콜백 지옥 발생 가능
- 에러 처리 어려움
- 코드 가독성 저하
- 디버깅 어려움

### 9. 콜백 vs Promise vs async/await 비교

```javascript
// 콜백
getData((data1) => {
  processData(data1, (data2) => {
    console.log(data2);
  });
});

// Promise
getData()
  .then((data1) => processData(data1))
  .then((data2) => console.log(data2));

// async/await
async function main() {
  const data1 = await getData();
  const data2 = await processData(data1);
  console.log(data2);
}
```

### 10. 콜백을 Promise로 변환

```javascript
// 콜백 기반 함수
function fetchDataCallback(callback) {
  setTimeout(() => {
    callback(null, "데이터");
  }, 1000);
}

// Promise로 변환
function fetchDataPromise() {
  return new Promise((resolve, reject) => {
    fetchDataCallback((error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve(data);
      }
    });
  });
}

// 사용
fetchDataPromise()
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

## 💡 React와의 연결

### 1. 이벤트 핸들러와 콜백

```javascript
function Button() {
  const handleClick = () => {
    console.log("버튼 클릭됨");
  };

  return <button onClick={handleClick}>클릭</button>;
}
```

### 2. 비동기 콜백 처리

```javascript
function DataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // 콜백 방식
    fetchData((result) => {
      setData(result);
    });
  }, []);

  return <div>{data ? data.name : "Loading..."}</div>;
}
```

### 3. 콜백을 Promise로 변환

```javascript
function DataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Promise로 변환하여 사용
    fetchDataPromise()
      .then((result) => setData(result))
      .catch((error) => console.error(error));
  }, []);

  return <div>{data ? data.name : "Loading..."}</div>;
}
```

### 4. async/await로 개선

```javascript
function DataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const result = await fetchDataPromise();
        setData(result);
      } catch (error) {
        console.error(error);
      }
    }

    loadData();
  }, []);

  return <div>{data ? data.name : "Loading..."}</div>;
}
```

### 5. 커스텀 훅과 콜백

```javascript
function useCallbackData(fetchFunction) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFunction((result) => {
      setData(result);
      setLoading(false);
    });
  }, [fetchFunction]);

  return { data, loading };
}

// 사용
function Component() {
  const { data, loading } = useCallbackData(fetchData);

  if (loading) return <div>로딩 중...</div>;
  return <div>{data.name}</div>;
}
```

## ✅ 학습 체크리스트

- [ ] 콜백의 개념을 설명할 수 있나요?
- [ ] 콜백 지옥의 문제점을 이해하셨나요?
- [ ] 콜백 지옥을 해결하는 방법을 아시나요?
- [ ] 에러 우선 콜백 패턴을 이해하셨나요?

## 🔍 실습 과제

1. 콜백을 사용한 비동기 작업을 구현해보세요.

2. 콜백 지옥을 만들어보고, Promise와 async/await로 개선해보세요.

3. Node.js 스타일의 에러 우선 콜백을 구현해보세요.

## 📚 더 공부하기

- [MDN - 콜백 함수](https://developer.mozilla.org/ko/docs/Glossary/Callback_function)
- [JavaScript.info - 콜백](https://ko.javascript.info/callbacks)
- [Node.js - 에러 우선 콜백](https://nodejs.org/api/errors.html#errors_error_first_callbacks)

