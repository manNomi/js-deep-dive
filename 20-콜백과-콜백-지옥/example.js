// ============================================
// 20. 콜백과 콜백 지옥 - 실습 예제
// ============================================

console.log("=== 1. 기본 콜백 ===\n");

// 동기 콜백
function greet(name, callback) {
  console.log(`안녕하세요, ${name}님!`);
  callback();
}

greet("홍길동", () => {
  console.log("인사 완료");
});
console.log();

setTimeout(() => {
  console.log("=== 2. 비동기 콜백 ===\n");

  function fetchData(callback) {
    setTimeout(() => {
      const data = "데이터";
      callback(data);
    }, 100);
  }

  fetchData((data) => {
    console.log("받은 데이터:", data);
  });

  console.log("다음 작업 (먼저 실행됨)");
  console.log();
}, 200);

setTimeout(() => {
  console.log("=== 3. 콜백의 일반적인 사용 예 ===\n");

  // 배열 메서드
  const numbers = [1, 2, 3, 4, 5];

  console.log("forEach:");
  numbers.forEach((num) => {
    console.log(num);
  });

  console.log("\nmap:");
  const doubled = numbers.map((num) => num * 2);
  console.log(doubled);

  console.log("\nfilter:");
  const filtered = numbers.filter((num) => num > 3);
  console.log(filtered);
  console.log();
}, 500);

setTimeout(() => {
  console.log("=== 4. 콜백 지옥 예제 ===\n");

  // 시뮬레이션 함수들
  function getUser(id, callback) {
    setTimeout(() => {
      callback({ id, name: `사용자${id}` });
    }, 100);
  }

  function getPosts(userId, callback) {
    setTimeout(() => {
      callback([{ id: 1, title: "포스트1", userId }]);
    }, 100);
  }

  function getComments(postId, callback) {
    setTimeout(() => {
      callback([{ id: 1, text: "댓글1", postId }]);
    }, 100);
  }

  function getLikes(commentId, callback) {
    setTimeout(() => {
      callback({ count: 10, commentId });
    }, 100);
  }

  // ❌ 콜백 지옥
  console.log("콜백 지옥:");
  getUser(1, (user) => {
    console.log("사용자:", user);

    getPosts(user.id, (posts) => {
      console.log("포스트:", posts);

      getComments(posts[0].id, (comments) => {
        console.log("댓글:", comments);

        getLikes(comments[0].id, (likes) => {
          console.log("좋아요:", likes);
        });
      });
    });
  });
  console.log();
}, 800);

setTimeout(() => {
  console.log("=== 5. 콜백 지옥 해결: 함수 분리 ===\n");

  function getUser(id, callback) {
    setTimeout(() => {
      callback({ id, name: `사용자${id}` });
    }, 100);
  }

  function getPosts(userId, callback) {
    setTimeout(() => {
      callback([{ id: 1, title: "포스트1", userId }]);
    }, 100);
  }

  function getComments(postId, callback) {
    setTimeout(() => {
      callback([{ id: 1, text: "댓글1", postId }]);
    }, 100);
  }

  function getLikes(commentId, callback) {
    setTimeout(() => {
      callback({ count: 10, commentId });
    }, 100);
  }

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
  console.log();
}, 1200);

setTimeout(() => {
  console.log("=== 6. 에러 우선 콜백 ===\n");

  function fetchData(success, callback) {
    setTimeout(() => {
      if (success) {
        callback(null, "데이터");
      } else {
        callback(new Error("에러 발생"), null);
      }
    }, 100);
  }

  // 성공 케이스
  fetchData(true, (error, data) => {
    if (error) {
      console.error("에러:", error.message);
      return;
    }
    console.log("데이터:", data);
  });

  // 에러 케이스
  setTimeout(() => {
    fetchData(false, (error, data) => {
      if (error) {
        console.error("에러:", error.message);
        return;
      }
      console.log("데이터:", data);
    });
  }, 200);
  console.log();
}, 1600);

setTimeout(() => {
  console.log("=== 7. 콜백을 Promise로 변환 ===\n");

  // 콜백 기반 함수
  function fetchDataCallback(callback) {
    setTimeout(() => {
      callback(null, "데이터");
    }, 100);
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
    .then((data) => console.log("Promise 결과:", data))
    .catch((error) => console.error("Promise 에러:", error));
  console.log();
}, 2000);

setTimeout(() => {
  console.log("=== 8. 콜백 vs Promise vs async/await ===\n");

  function getData() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("데이터1"), 100);
    });
  }

  function processData(data) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data + " + 처리됨"), 100);
    });
  }

  // 콜백 (시뮬레이션)
  console.log("콜백 방식:");
  getData().then((data1) => {
    processData(data1).then((data2) => {
      console.log("결과:", data2);
    });
  });

  // Promise
  setTimeout(() => {
    console.log("\nPromise 방식:");
    getData()
      .then((data1) => processData(data1))
      .then((data2) => console.log("결과:", data2));
  }, 300);

  // async/await
  setTimeout(async () => {
    console.log("\nasync/await 방식:");
    const data1 = await getData();
    const data2 = await processData(data1);
    console.log("결과:", data2);
  }, 600);
  console.log();
}, 2400);

setTimeout(() => {
  console.log("=== 9. 복잡한 콜백 지옥 ===\n");

  function step1(callback) {
    setTimeout(() => callback("1단계 완료"), 50);
  }

  function step2(data, callback) {
    setTimeout(() => callback(data + " → 2단계 완료"), 50);
  }

  function step3(data, callback) {
    setTimeout(() => callback(data + " → 3단계 완료"), 50);
  }

  function step4(data, callback) {
    setTimeout(() => callback(data + " → 4단계 완료"), 50);
  }

  function step5(data, callback) {
    setTimeout(() => callback(data + " → 5단계 완료"), 50);
  }

  // ❌ 콜백 지옥
  step1((result1) => {
    step2(result1, (result2) => {
      step3(result2, (result3) => {
        step4(result3, (result4) => {
          step5(result4, (result5) => {
            console.log("최종 결과:", result5);
          });
        });
      });
    });
  });
  console.log();
}, 3000);

setTimeout(() => {
  console.log("=== 10. 콜백 지옥을 async/await로 개선 ===\n");

  function step1() {
    return new Promise((resolve) => {
      setTimeout(() => resolve("1단계 완료"), 50);
    });
  }

  function step2(data) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data + " → 2단계 완료"), 50);
    });
  }

  function step3(data) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data + " → 3단계 완료"), 50);
    });
  }

  function step4(data) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data + " → 4단계 완료"), 50);
    });
  }

  function step5(data) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data + " → 5단계 완료"), 50);
    });
  }

  // ✅ async/await로 개선
  async function process() {
    const result1 = await step1();
    const result2 = await step2(result1);
    const result3 = await step3(result2);
    const result4 = await step4(result3);
    const result5 = await step5(result4);
    console.log("최종 결과:", result5);
  }

  process();
  console.log();
}, 3500);

setTimeout(() => {
  console.log("=== 11. 병렬 콜백 처리 ===\n");

  function fetchUser(id, callback) {
    setTimeout(() => callback({ id, name: `사용자${id}` }), 100);
  }

  function fetchPosts(userId, callback) {
    setTimeout(() => callback([{ id: 1, title: "포스트1" }]), 100);
  }

  function fetchComments(userId, callback) {
    setTimeout(() => callback([{ id: 1, text: "댓글1" }]), 100);
  }

  // 순차 처리
  console.log("순차 처리:");
  fetchUser(1, (user) => {
    fetchPosts(user.id, (posts) => {
      fetchComments(user.id, (comments) => {
        console.log("사용자:", user);
        console.log("포스트:", posts);
        console.log("댓글:", comments);
      });
    });
  });

  // 병렬 처리 (Promise 사용)
  setTimeout(() => {
    console.log("\n병렬 처리:");
    Promise.all([
      new Promise((resolve) => fetchUser(1, resolve)),
      new Promise((resolve) => fetchPosts(1, resolve)),
      new Promise((resolve) => fetchComments(1, resolve)),
    ]).then(([user, posts, comments]) => {
      console.log("사용자:", user);
      console.log("포스트:", posts);
      console.log("댓글:", comments);
    });
  }, 500);
  console.log();
}, 4000);

setTimeout(() => {
  console.log("=== 12. 콜백 체이닝 ===\n");

  function add(value, callback) {
    setTimeout(() => callback(value + 1), 50);
  }

  function multiply(value, callback) {
    setTimeout(() => callback(value * 2), 50);
  }

  function subtract(value, callback) {
    setTimeout(() => callback(value - 1), 50);
  }

  // 콜백 체이닝
  add(5, (result1) => {
    multiply(result1, (result2) => {
      subtract(result2, (result3) => {
        console.log("최종 결과:", result3);
        // (5 + 1) * 2 - 1 = 11
      });
    });
  });
  console.log();
}, 4500);

setTimeout(() => {
  console.log("=== 13. 콜백과 클로저 ===\n");

  function createCounter() {
    let count = 0;

    return function increment(callback) {
      count++;
      callback(count);
    };
  }

  const counter = createCounter();

  counter((count) => {
    console.log("카운트:", count);
  });

  counter((count) => {
    console.log("카운트:", count);
  });

  counter((count) => {
    console.log("카운트:", count);
  });
  console.log();
}, 5000);

setTimeout(() => {
  console.log("=== 14. 콜백과 this 바인딩 ===\n");

  const obj = {
    name: "객체",
    getName: function (callback) {
      callback(this.name);
    },
  };

  obj.getName((name) => {
    console.log("이름:", name);
  });

  // 화살표 함수와 일반 함수의 차이
  const obj2 = {
    name: "객체2",
    getName: function (callback) {
      setTimeout(() => {
        callback(this.name);
      }, 100);
    },
  };

  obj2.getName(function (name) {
    console.log("일반 함수:", name); // undefined (this 바인딩 문제)
  });

  obj2.getName((name) => {
    console.log("화살표 함수:", name); // 객체2 (렉시컬 this)
  });
  console.log();
}, 5500);

setTimeout(() => {
  console.log("=== 15. 실전 예제: 데이터 로딩 ===\n");

  function loadUserData(userId, callback) {
    console.log("사용자 데이터 로딩 중...");

    setTimeout(() => {
      const user = {
        id: userId,
        name: "홍길동",
        email: "hong@example.com",
      };
      callback(null, user);
    }, 200);
  }

  function loadUserPosts(userId, callback) {
    console.log("포스트 로딩 중...");

    setTimeout(() => {
      const posts = [
        { id: 1, title: "포스트1", userId },
        { id: 2, title: "포스트2", userId },
      ];
      callback(null, posts);
    }, 200);
  }

  function loadPostComments(postId, callback) {
    console.log("댓글 로딩 중...");

    setTimeout(() => {
      const comments = [
        { id: 1, text: "댓글1", postId },
        { id: 2, text: "댓글2", postId },
      ];
      callback(null, comments);
    }, 200);
  }

  // 콜백 지옥
  loadUserData(1, (error, user) => {
    if (error) {
      console.error("에러:", error);
      return;
    }

    console.log("사용자:", user);

    loadUserPosts(user.id, (error, posts) => {
      if (error) {
        console.error("에러:", error);
        return;
      }

      console.log("포스트:", posts);

      loadPostComments(posts[0].id, (error, comments) => {
        if (error) {
          console.error("에러:", error);
          return;
        }

        console.log("댓글:", comments);
        console.log("모든 데이터 로딩 완료!");
      });
    });
  });
  console.log();
}, 6000);

console.log("\n💡 콜백 핵심 개념:");
console.log("1. 콜백: 함수의 인자로 전달되는 함수");
console.log("2. 콜백 지옥: 중첩된 콜백으로 인한 코드 복잡도 증가");
console.log("3. 해결책: 함수 분리, Promise, async/await");
console.log("4. 에러 우선 콜백: 첫 번째 인자로 에러를 전달하는 패턴");

