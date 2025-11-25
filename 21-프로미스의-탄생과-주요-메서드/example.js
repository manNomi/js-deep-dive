// ============================================
// 21. 프로미스의 탄생과 주요 메서드 - 실습 예제
// ============================================

console.log("=== 1. Promise 기본 생성 ===\n");

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("성공!");
    } else {
      reject(new Error("실패!"));
    }
  }, 100);
});

promise
  .then((result) => console.log("결과:", result))
  .catch((error) => console.error("에러:", error.message));
console.log();

setTimeout(() => {
  console.log("=== 2. Promise 상태 ===\n");

  // pending
  const pendingPromise = new Promise(() => {
    // 아직 resolve/reject 호출 안 함
  });
  console.log("pending 상태:", pendingPromise);

  // fulfilled
  const fulfilledPromise = Promise.resolve("이행됨");
  console.log("fulfilled 상태:", fulfilledPromise);

  // rejected
  const rejectedPromise = Promise.reject(new Error("거부됨"));
  rejectedPromise.catch(() => {}); // 에러 처리
  console.log("rejected 상태:", rejectedPromise);
  console.log();
}, 200);

setTimeout(() => {
  console.log("=== 3. Promise 체이닝 ===\n");

  function fetchUser(id) {
    return Promise.resolve({ id, name: `사용자${id}` });
  }

  function fetchPosts(userId) {
    return Promise.resolve([
      { id: 1, title: "포스트1", userId },
      { id: 2, title: "포스트2", userId },
    ]);
  }

  function fetchComments(postId) {
    return Promise.resolve([
      { id: 1, text: "댓글1", postId },
      { id: 2, text: "댓글2", postId },
    ]);
  }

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
  console.log();
}, 500);

setTimeout(() => {
  console.log("=== 4. Promise.all() ===\n");

  const promise1 = new Promise((resolve) =>
    setTimeout(() => resolve("데이터1"), 200)
  );
  const promise2 = new Promise((resolve) =>
    setTimeout(() => resolve("데이터2"), 200)
  );
  const promise3 = new Promise((resolve) =>
    setTimeout(() => resolve("데이터3"), 200)
  );

  Promise.all([promise1, promise2, promise3])
    .then((results) => {
      console.log("모든 작업 완료:", results);
    })
    .catch((error) => {
      console.error("에러:", error);
    });
  console.log();
}, 800);

setTimeout(() => {
  console.log("=== 5. Promise.all() 실패 케이스 ===\n");

  const promise1 = Promise.resolve("성공1");
  const promise2 = Promise.reject(new Error("실패"));
  const promise3 = Promise.resolve("성공3");

  Promise.all([promise1, promise2, promise3])
    .then((results) => {
      console.log("결과:", results);
    })
    .catch((error) => {
      console.log("하나라도 실패:", error.message);
    });
  console.log();
}, 1200);

setTimeout(() => {
  console.log("=== 6. Promise.race() ===\n");

  const promise1 = new Promise((resolve) =>
    setTimeout(() => resolve("빠른 작업"), 100)
  );
  const promise2 = new Promise((resolve) =>
    setTimeout(() => resolve("느린 작업"), 500)
  );
  const promise3 = new Promise((resolve) =>
    setTimeout(() => resolve("더 느린 작업"), 1000)
  );

  Promise.race([promise1, promise2, promise3])
    .then((result) => {
      console.log("가장 빠른 결과:", result);
    })
    .catch((error) => {
      console.error("에러:", error);
    });
  console.log();
}, 1500);

setTimeout(() => {
  console.log("=== 7. Promise.allSettled() ===\n");

  const promise1 = Promise.resolve("성공1");
  const promise2 = Promise.reject(new Error("실패"));
  const promise3 = Promise.resolve("성공3");

  Promise.allSettled([promise1, promise2, promise3]).then((results) => {
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        console.log(`Promise ${index + 1} 성공:`, result.value);
      } else {
        console.log(`Promise ${index + 1} 실패:`, result.reason.message);
      }
    });
  });
  console.log();
}, 2000);

setTimeout(() => {
  console.log("=== 8. Promise.any() ===\n");

  const promise1 = Promise.reject(new Error("실패1"));
  const promise2 = Promise.resolve("성공2");
  const promise3 = Promise.reject(new Error("실패3"));

  Promise.any([promise1, promise2, promise3])
    .then((result) => {
      console.log("성공한 결과:", result);
    })
    .catch((error) => {
      console.log("모두 실패:", error.message);
    });
  console.log();
}, 2500);

setTimeout(() => {
  console.log("=== 9. Promise.any() 모두 실패 ===\n");

  const promise1 = Promise.reject(new Error("실패1"));
  const promise2 = Promise.reject(new Error("실패2"));
  const promise3 = Promise.reject(new Error("실패3"));

  Promise.any([promise1, promise2, promise3])
    .then((result) => {
      console.log("성공한 결과:", result);
    })
    .catch((error) => {
      console.log("모두 실패:", error.name); // AggregateError
    });
  console.log();
}, 3000);

setTimeout(() => {
  console.log("=== 10. Promise 에러 처리 ===\n");

  // catch() 사용
  Promise.reject(new Error("에러1"))
    .then((value) => console.log(value))
    .catch((error) => console.log("catch:", error.message));

  // then()의 두 번째 인자 사용
  setTimeout(() => {
    Promise.reject(new Error("에러2")).then(
      (value) => console.log(value),
      (error) => console.log("then 두 번째 인자:", error.message)
    );
  }, 100);
  console.log();
}, 3500);

setTimeout(() => {
  console.log("=== 11. Promise.finally() ===\n");

  Promise.resolve("성공")
    .then((value) => {
      console.log("성공:", value);
      return value;
    })
    .catch((error) => {
      console.error("에러:", error);
    })
    .finally(() => {
      console.log("항상 실행됨");
    });

  setTimeout(() => {
    Promise.reject(new Error("실패"))
      .then((value) => console.log(value))
      .catch((error) => console.error("에러:", error.message))
      .finally(() => {
        console.log("항상 실행됨 (에러 케이스)");
      });
  }, 100);
  console.log();
}, 4000);

setTimeout(() => {
  console.log("=== 12. Promise와 async/await ===\n");

  function fetchData() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("데이터"), 100);
    });
  }

  // Promise
  fetchData()
    .then((data) => console.log("Promise:", data))
    .catch((error) => console.error(error));

  // async/await
  (async () => {
    try {
      const data = await fetchData();
      console.log("async/await:", data);
    } catch (error) {
      console.error(error);
    }
  })();
  console.log();
}, 4500);

setTimeout(() => {
  console.log("=== 13. Promise 재시도 패턴 ===\n");

  function retry(fn, maxAttempts = 3) {
    return new Promise((resolve, reject) => {
      let attempts = 0;

      function attempt() {
        attempts++;
        console.log(`시도 ${attempts}/${maxAttempts}`);

        fn()
          .then(resolve)
          .catch((error) => {
            if (attempts >= maxAttempts) {
              reject(error);
            } else {
              setTimeout(attempt, 200);
            }
          });
      }

      attempt();
    });
  }

  let attemptCount = 0;
  function unstableOperation() {
    return new Promise((resolve, reject) => {
      attemptCount++;
      if (attemptCount < 3) {
        reject(new Error("실패"));
      } else {
        resolve("성공!");
      }
    });
  }

  retry(unstableOperation)
    .then((result) => console.log("최종 결과:", result))
    .catch((error) => console.error("최종 실패:", error.message));
  console.log();
}, 5000);

setTimeout(() => {
  console.log("=== 14. Promise 타임아웃 패턴 ===\n");

  function withTimeout(promise, timeout) {
    return Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("타임아웃")), timeout)
      ),
    ]);
  }

  // 정상 케이스
  const fastPromise = new Promise((resolve) =>
    setTimeout(() => resolve("빠른 작업 완료"), 100)
  );

  withTimeout(fastPromise, 500)
    .then((result) => console.log("성공:", result))
    .catch((error) => console.error("에러:", error.message));

  // 타임아웃 케이스
  setTimeout(() => {
    const slowPromise = new Promise((resolve) =>
      setTimeout(() => resolve("느린 작업 완료"), 1000)
    );

    withTimeout(slowPromise, 500)
      .then((result) => console.log("성공:", result))
      .catch((error) => console.error("에러:", error.message));
  }, 300);
  console.log();
}, 6000);

setTimeout(() => {
  console.log("=== 15. Promise.all vs Promise.allSettled ===\n");

  const promises = [
    Promise.resolve("성공1"),
    Promise.reject(new Error("실패")),
    Promise.resolve("성공3"),
  ];

  // Promise.all: 하나라도 실패하면 catch 실행
  Promise.all(promises)
    .then((results) => console.log("all 성공:", results))
    .catch((error) => console.log("all 실패:", error.message));

  // Promise.allSettled: 모두 완료될 때까지 기다림
  setTimeout(() => {
    Promise.allSettled(promises).then((results) => {
      console.log("allSettled 결과:");
      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          console.log(`  ${index + 1}. 성공:`, result.value);
        } else {
          console.log(`  ${index + 1}. 실패:`, result.reason.message);
        }
      });
    });
  }, 200);
  console.log();
}, 7000);

setTimeout(() => {
  console.log("=== 16. Promise.race vs Promise.any ===\n");

  const promises = [
    Promise.reject(new Error("실패1")),
    new Promise((resolve) => setTimeout(() => resolve("성공2"), 100)),
    Promise.reject(new Error("실패3")),
  ];

  // Promise.race: 가장 먼저 완료된 것 (성공/실패 무관)
  Promise.race(promises)
    .then((result) => console.log("race 성공:", result))
    .catch((error) => console.log("race 실패:", error.message));

  // Promise.any: 하나라도 성공하면 그 결과
  setTimeout(() => {
    Promise.any(promises)
      .then((result) => console.log("any 성공:", result))
      .catch((error) => console.log("any 실패:", error.message));
  }, 200);
  console.log();
}, 8000);

setTimeout(() => {
  console.log("=== 17. Promise.race() 에러 처리 엣지 케이스 ===\n");

  // 케이스 1: 먼저 끝난 것이 에러인 경우
  console.log("케이스 1: 먼저 끝난 것이 에러");
  const fastError = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("빠른 에러")), 50)
  );
  const slowSuccess = new Promise((resolve) =>
    setTimeout(() => resolve("느린 성공"), 200)
  );

  Promise.race([fastError, slowSuccess])
    .then((result) => {
      console.log("성공:", result);
    })
    .catch((error) => {
      console.log("catch 처리됨:", error.message);
      console.log("→ 먼저 끝난 에러가 catch로 처리됩니다");
    });

  // 케이스 2: 나중에 끝난 것이 에러인 경우
  setTimeout(() => {
    console.log("\n케이스 2: 나중에 끝난 것이 에러");
    const fastSuccess = new Promise((resolve) =>
      setTimeout(() => resolve("빠른 성공"), 50)
    );
    const slowError = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("느린 에러")), 200)
    );

    Promise.race([fastSuccess, slowError])
      .then((result) => {
        console.log("성공:", result);
        console.log("→ 먼저 끝난 성공이 처리되고, 나중 에러는 무시됩니다");
      })
      .catch((error) => {
        console.log("catch 처리됨:", error.message);
      });
  }, 300);

  // 케이스 3: 모두 에러인 경우
  setTimeout(() => {
    console.log("\n케이스 3: 모두 에러인 경우");
    const error1 = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("에러1")), 50)
    );
    const error2 = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("에러2")), 100)
    );
    const error3 = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("에러3")), 150)
    );

    Promise.race([error1, error2, error3])
      .then((result) => {
        console.log("성공:", result);
      })
      .catch((error) => {
        console.log("catch 처리됨:", error.message);
        console.log("→ 가장 먼저 끝난 에러만 catch로 처리됩니다");
      });
  }, 600);

  // 케이스 4: 동시에 완료되는 경우 (에러 우선)
  setTimeout(() => {
    console.log("\n케이스 4: 동시에 완료 (에러와 성공)");
    const simultaneousError = Promise.reject(new Error("동시 에러"));
    const simultaneousSuccess = Promise.resolve("동시 성공");

    Promise.race([simultaneousError, simultaneousSuccess])
      .then((result) => {
        console.log("성공:", result);
      })
      .catch((error) => {
        console.log("catch 처리됨:", error.message);
        console.log("→ reject는 resolve보다 먼저 처리됩니다");
      });
  }, 900);
  console.log();
}, 8500);

setTimeout(() => {
  console.log("=== 19. 복잡한 Promise 체이닝 ===\n");

  function step1() {
    return Promise.resolve("1단계");
  }

  function step2(data) {
    return Promise.resolve(data + " → 2단계");
  }

  function step3(data) {
    return Promise.resolve(data + " → 3단계");
  }

  function step4(data) {
    return Promise.resolve(data + " → 4단계");
  }

  step1()
    .then(step2)
    .then(step3)
    .then(step4)
    .then((result) => console.log("최종 결과:", result))
    .catch((error) => console.error("에러:", error));
  console.log();
}, 9000);

setTimeout(() => {
  console.log("=== 20. Promise와 콜백 변환 ===\n");

  // 콜백을 Promise로 변환
  function callbackToPromise(fn) {
    return new Promise((resolve, reject) => {
      fn((error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  }

  function fetchDataCallback(callback) {
    setTimeout(() => {
      callback(null, "데이터");
    }, 100);
  }

  // 사용
  callbackToPromise(fetchDataCallback)
    .then((data) => console.log("결과:", data))
    .catch((error) => console.error("에러:", error));
  console.log();
}, 10000);

setTimeout(() => {
  console.log("=== 21. Promise 병렬 처리 ===\n");

  function fetchUser(id) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ id, name: `사용자${id}` }), 200);
    });
  }

  function fetchPosts(userId) {
    return new Promise((resolve) => {
      setTimeout(() => resolve([{ id: 1, title: "포스트1" }]), 200);
    });
  }

  function fetchComments(userId) {
    return new Promise((resolve) => {
      setTimeout(() => resolve([{ id: 1, text: "댓글1" }]), 200);
    });
  }

  // 순차 처리
  async function sequential() {
    const start = Date.now();
    const user = await fetchUser(1);
    const posts = await fetchPosts(user.id);
    const comments = await fetchComments(user.id);
    const end = Date.now();
    console.log("순차 처리 완료:", { user, posts, comments });
    console.log("소요 시간:", end - start, "ms");
  }

  // 병렬 처리
  async function parallel() {
    const start = Date.now();
    const user = await fetchUser(1);
    const [posts, comments] = await Promise.all([
      fetchPosts(user.id),
      fetchComments(user.id),
    ]);
    const end = Date.now();
    console.log("병렬 처리 완료:", { user, posts, comments });
    console.log("소요 시간:", end - start, "ms");
  }

  sequential().then(() => {
    parallel();
  });
  console.log();
}, 11000);

setTimeout(() => {
  console.log("=== 22. 실전 예제: 데이터 로딩 ===\n");

  function loadUserData(userId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: userId,
          name: "홍길동",
          email: "hong@example.com",
        });
      }, 200);
    });
  }

  function loadUserPosts(userId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, title: "포스트1", userId },
          { id: 2, title: "포스트2", userId },
        ]);
      }, 200);
    });
  }

  function loadPostComments(postId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, text: "댓글1", postId },
          { id: 2, text: "댓글2", postId },
        ]);
      }, 200);
    });
  }

  // Promise 체이닝
  loadUserData(1)
    .then((user) => {
      console.log("사용자:", user);
      return loadUserPosts(user.id);
    })
    .then((posts) => {
      console.log("포스트:", posts);
      return loadPostComments(posts[0].id);
    })
    .then((comments) => {
      console.log("댓글:", comments);
      console.log("모든 데이터 로딩 완료!");
    })
    .catch((error) => {
      console.error("에러:", error);
    });
  console.log();
}, 13000);

console.log("\n💡 Promise 핵심 개념:");
console.log("1. Promise: 비동기 작업의 결과를 나타내는 객체");
console.log("2. 상태: pending → fulfilled/rejected");
console.log("3. 주요 메서드: then, catch, finally");
console.log("4. 정적 메서드: all, race, allSettled, any");
console.log("5. async/await는 Promise의 문법적 설탕");
