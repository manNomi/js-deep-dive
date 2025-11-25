// ============================================
// 19. 비동기란? - 실습 예제
// ============================================

console.log("=== 1. 동기 vs 비동기 ===\n");

// 동기 코드
console.log("동기: 1");
console.log("동기: 2");
console.log("동기: 3");

// 비동기 코드
console.log("비동기: 1");

setTimeout(() => {
  console.log("비동기: 2 (1초 후)");
}, 1000);

console.log("비동기: 3");
console.log();

setTimeout(() => {
  console.log("=== 2. 동기 방식의 문제 ===\n");

  // ❌ 동기 방식 (블로킹)
  function blockingTask() {
    const start = Date.now();
    while (Date.now() - start < 2000) {
      // 2초 동안 블로킹
    }
    console.log("블로킹 작업 완료");
  }

  console.log("시작");
  blockingTask(); // 2초 동안 멈춤
  console.log("끝");
  console.log();
}, 2000);

setTimeout(() => {
  console.log("=== 3. 비동기 방식의 해결 ===\n");

  // ✅ 비동기 방식 (논블로킹)
  function nonBlockingTask() {
    console.log("비동기 작업 시작");

    setTimeout(() => {
      console.log("비동기 작업 완료");
    }, 2000);
  }

  console.log("시작");
  nonBlockingTask(); // 즉시 실행
  console.log("끝 (바로 실행됨)");
  console.log();
}, 4000);

setTimeout(() => {
  console.log("=== 4. 비동기 작업의 종류 ===\n");

  // 1. 타이머
  console.log("타이머 시작");
  setTimeout(() => {
    console.log("타이머 완료");
  }, 1000);

  // 2. Promise
  Promise.resolve().then(() => {
    console.log("Promise 완료");
  });

  // 3. 비동기 함수
  async function asyncTask() {
    await Promise.resolve();
    console.log("async/await 완료");
  }
  asyncTask();

  console.log("동기 코드");
  console.log();
}, 5000);

setTimeout(() => {
  console.log("=== 5. 콜백 방식 ===\n");

  function fetchData(callback) {
    setTimeout(() => {
      callback("데이터");
    }, 100);
  }

  fetchData((data) => {
    console.log("콜백 결과:", data);
  });

  console.log("콜백 호출 후");
  console.log();
}, 6000);

setTimeout(() => {
  console.log("=== 6. Promise 방식 ===\n");

  function fetchData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("데이터");
      }, 100);
    });
  }

  fetchData().then((data) => {
    console.log("Promise 결과:", data);
  });

  console.log("Promise 호출 후");
  console.log();
}, 7000);

setTimeout(() => {
  console.log("=== 7. async/await 방식 ===\n");

  async function fetchData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("데이터");
      }, 100);
    });
  }

  async function main() {
    console.log("시작");
    const data = await fetchData();
    console.log("async/await 결과:", data);
    console.log("끝");
  }

  main();
  console.log("main 호출 후");
  console.log();
}, 8000);

setTimeout(() => {
  console.log("=== 8. 비동기 패턴 비교 ===\n");

  function fetchData1() {
    return Promise.resolve("데이터1");
  }

  function fetchData2(data) {
    return Promise.resolve(data + " + 데이터2");
  }

  function fetchData3(data) {
    return Promise.resolve(data + " + 데이터3");
  }

  // Promise 체이닝
  fetchData1()
    .then((data1) => fetchData2(data1))
    .then((data2) => fetchData3(data2))
    .then((data3) => {
      console.log("Promise 체이닝:", data3);
    });

  // async/await
  (async () => {
    const data1 = await fetchData1();
    const data2 = await fetchData2(data1);
    const data3 = await fetchData3(data2);
    console.log("async/await:", data3);
  })();

  console.log("비동기 호출 후");
  console.log();
}, 9000);

setTimeout(() => {
  console.log("=== 9. 비동기 에러 처리 ===\n");

  // 콜백 방식
  function fetchDataCallback(callback) {
    setTimeout(() => {
      try {
        const data = "데이터";
        callback(null, data);
      } catch (error) {
        callback(error, null);
      }
    }, 100);
  }

  fetchDataCallback((error, data) => {
    if (error) {
      console.error("콜백 에러:", error);
      return;
    }
    console.log("콜백 성공:", data);
  });

  // Promise 방식
  function fetchDataPromise() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const data = "데이터";
          resolve(data);
        } catch (error) {
          reject(error);
        }
      }, 100);
    });
  }

  fetchDataPromise()
    .then((data) => console.log("Promise 성공:", data))
    .catch((error) => console.error("Promise 에러:", error));

  // async/await 방식
  async function fetchDataAsync() {
    try {
      const data = await fetchDataPromise();
      console.log("async/await 성공:", data);
    } catch (error) {
      console.error("async/await 에러:", error);
    }
  }

  fetchDataAsync();
  console.log();
}, 10000);

setTimeout(() => {
  console.log("=== 10. 순차 처리 vs 병렬 처리 ===\n");

  function fetchData1() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("데이터1"), 500);
    });
  }

  function fetchData2() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("데이터2"), 500);
    });
  }

  function fetchData3() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("데이터3"), 500);
    });
  }

  // 순차 처리
  async function sequential() {
    const start = Date.now();
    const data1 = await fetchData1();
    const data2 = await fetchData2();
    const data3 = await fetchData3();
    const end = Date.now();
    console.log("순차 처리:", { data1, data2, data3 });
    console.log("소요 시간:", end - start, "ms");
  }

  // 병렬 처리
  async function parallel() {
    const start = Date.now();
    const [data1, data2, data3] = await Promise.all([
      fetchData1(),
      fetchData2(),
      fetchData3(),
    ]);
    const end = Date.now();
    console.log("병렬 처리:", { data1, data2, data3 });
    console.log("소요 시간:", end - start, "ms");
  }

  sequential().then(() => {
    parallel();
  });
  console.log();
}, 11000);

setTimeout(() => {
  console.log("=== 11. 비동기와 동기 혼합 ===\n");

  console.log("1. 동기");

  setTimeout(() => {
    console.log("2. 비동기 (setTimeout)");
  }, 0);

  Promise.resolve().then(() => {
    console.log("3. 비동기 (Promise)");
  });

  console.log("4. 동기");
  console.log();
}, 12000);

setTimeout(() => {
  console.log("=== 12. 실제 사용 예제: 데이터 가져오기 ===\n");

  // 시뮬레이션: API 호출
  function fetchUserData(userId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: userId,
          name: "홍길동",
          email: "hong@example.com",
        });
      }, 500);
    });
  }

  async function displayUser(userId) {
    console.log("사용자 데이터 로딩 중...");
    const user = await fetchUserData(userId);
    console.log("사용자 데이터:", user);
  }

  displayUser(1);
  console.log("다른 작업 계속 진행...");
  console.log();
}, 13000);

setTimeout(() => {
  console.log("=== 13. 여러 비동기 작업 조합 ===\n");

  async function fetchUser(id) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ id, name: `사용자${id}` }), 200);
    });
  }

  async function fetchPosts(userId) {
    return new Promise((resolve) => {
      setTimeout(() => resolve([{ id: 1, title: "포스트1" }]), 200);
    });
  }

  async function fetchComments(postId) {
    return new Promise((resolve) => {
      setTimeout(() => resolve([{ id: 1, text: "댓글1" }]), 200);
    });
  }

  async function loadUserData(userId) {
    const user = await fetchUser(userId);
    const posts = await fetchPosts(user.id);
    const comments = await fetchComments(posts[0].id);

    console.log("사용자:", user);
    console.log("포스트:", posts);
    console.log("댓글:", comments);
  }

  loadUserData(1);
  console.log();
}, 14000);

setTimeout(() => {
  console.log("=== 14. 비동기 작업 취소 ===\n");

  let timeoutId;

  function startTask() {
    timeoutId = setTimeout(() => {
      console.log("작업 완료");
    }, 2000);
    console.log("작업 시작");
  }

  function cancelTask() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      console.log("작업 취소됨");
    }
  }

  startTask();
  setTimeout(() => {
    cancelTask();
  }, 500);
  console.log();
}, 15000);

setTimeout(() => {
  console.log("=== 15. Promise.race 예제 ===\n");

  function fastTask() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("빠른 작업"), 100);
    });
  }

  function slowTask() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("느린 작업"), 1000);
    });
  }

  Promise.race([fastTask(), slowTask()]).then((result) => {
    console.log("가장 빠른 결과:", result);
  });
  console.log();
}, 16000);

console.log("\n💡 비동기 핵심 개념:");
console.log("1. 동기: 순차 실행, 블로킹");
console.log("2. 비동기: 병렬 실행, 논블로킹");
console.log("3. JavaScript는 단일 스레드이지만 비동기로 동시성 구현");
console.log("4. 콜백 → Promise → async/await로 발전");

