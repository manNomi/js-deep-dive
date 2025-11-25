// ============================================
// 18. 이벤트 루프의 순서 - 실습 예제
// ============================================

console.log("=== 1. 기본 실행 순서 ===\n");

console.log("1. 동기 코드");

setTimeout(() => {
  console.log("4. setTimeout (매크로태스크)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (마이크로태스크)");
});

console.log("2. 동기 코드");
console.log();

// 출력 순서:
// 1. 동기 코드
// 2. 동기 코드
// 3. Promise (마이크로태스크)
// 4. setTimeout (매크로태스크)

setTimeout(() => {
  console.log("=== 2. 마이크로태스크 체이닝 ===\n");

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
  console.log();
}, 100);

setTimeout(() => {
  console.log("=== 3. 중첩된 비동기 작업 ===\n");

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
  console.log();
}, 200);

setTimeout(() => {
  console.log("=== 4. 복잡한 실행 순서 ===\n");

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
  console.log();
}, 300);

setTimeout(() => {
  console.log("=== 5. queueMicrotask vs Promise ===\n");

  console.log("시작");

  setTimeout(() => console.log("setTimeout"), 0);

  queueMicrotask(() => {
    console.log("queueMicrotask");
  });

  Promise.resolve().then(() => {
    console.log("Promise");
  });

  console.log("끝");
  console.log();
}, 400);

setTimeout(() => {
  console.log("=== 6. async/await 실행 순서 ===\n");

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
  console.log();
}, 500);

setTimeout(() => {
  console.log("=== 7. 실행 순서 퀴즈 1 ===\n");

  console.log("A");

  setTimeout(() => console.log("B"), 0);

  Promise.resolve()
    .then(() => console.log("C"))
    .then(() => console.log("D"));

  console.log("E");

  // 정답: A, E, C, D, B
  console.log();
}, 600);

setTimeout(() => {
  console.log("=== 8. 실행 순서 퀴즈 2 ===\n");

  console.log("1");

  setTimeout(() => {
    console.log("2");
    Promise.resolve().then(() => console.log("3"));
  }, 0);

  new Promise((resolve) => {
    console.log("4");
    resolve();
  }).then(() => {
    console.log("5");
  });

  console.log("6");

  // 정답: 1, 4, 6, 5, 2, 3
  console.log();
}, 700);

setTimeout(() => {
  console.log("=== 9. 더 복잡한 퀴즈 ===\n");

  console.log("1");

  setTimeout(() => {
    console.log("2");
    Promise.resolve().then(() => {
      console.log("3");
      setTimeout(() => {
        console.log("4");
      }, 0);
    });
  }, 0);

  Promise.resolve()
    .then(() => {
      console.log("5");
      setTimeout(() => {
        console.log("6");
      }, 0);
    })
    .then(() => {
      console.log("7");
    });

  console.log("8");

  // 정답: 1, 8, 5, 7, 2, 3, 6, 4
  console.log();
}, 800);

setTimeout(() => {
  console.log("=== 10. 마이크로태스크 연쇄 실행 ===\n");

  Promise.resolve()
    .then(() => {
      console.log("첫 번째 then");
      return Promise.resolve();
    })
    .then(() => {
      console.log("두 번째 then");
      return Promise.resolve();
    })
    .then(() => {
      console.log("세 번째 then");
    });

  setTimeout(() => {
    console.log("매크로태스크");
  }, 0);

  console.log("동기 코드");
  console.log();
}, 900);

setTimeout(() => {
  console.log("=== 11. Promise.all과 실행 순서 ===\n");

  const promise1 = Promise.resolve("첫 번째");
  const promise2 = Promise.resolve("두 번째");
  const promise3 = Promise.resolve("세 번째");

  console.log("Promise.all 시작");

  Promise.all([promise1, promise2, promise3]).then((results) => {
    console.log("모든 Promise 완료:", results);
  });

  setTimeout(() => {
    console.log("setTimeout");
  }, 0);

  console.log("동기 코드 끝");
  console.log();
}, 1000);

setTimeout(() => {
  console.log("=== 12. async/await 중첩 ===\n");

  async function outer() {
    console.log("outer 시작");
    await Promise.resolve();
    console.log("outer await 이후");

    async function inner() {
      console.log("inner 시작");
      await Promise.resolve();
      console.log("inner await 이후");
    }

    await inner();
    console.log("outer 끝");
  }

  console.log("1");
  outer();
  console.log("2");
  console.log();
}, 1100);

setTimeout(() => {
  console.log("=== 13. 이벤트 루프 한 사이클 시뮬레이션 ===\n");

  console.log("사이클 1 시작");

  // 동기 코드
  console.log("동기 코드");

  // 마이크로태스크
  Promise.resolve().then(() => {
    console.log("마이크로태스크 1");
  });

  Promise.resolve().then(() => {
    console.log("마이크로태스크 2");
  });

  // 매크로태스크
  setTimeout(() => {
    console.log("매크로태스크 1");
  }, 0);

  setTimeout(() => {
    console.log("매크로태스크 2");
  }, 0);

  console.log("사이클 1 끝");
  console.log();
}, 1200);

setTimeout(() => {
  console.log("=== 14. React State 배칭 시뮬레이션 ===\n");

  // React의 배칭 시뮬레이션
  let count = 0;
  const updates = [];

  function setState(updater) {
    updates.push(updater);

    // 마이크로태스크로 배칭
    if (updates.length === 1) {
      queueMicrotask(() => {
        console.log("배칭 시작");
        updates.forEach((update) => {
          count = update(count);
          console.log(`업데이트: ${count}`);
        });
        console.log("최종 count:", count);
        updates.length = 0;
      });
    }
  }

  console.log("초기 count:", count);

  setState((c) => c + 1);
  setState((c) => c + 1);
  setState((c) => c + 1);

  console.log("setState 호출 직후 count:", count); // 아직 0
  console.log();
}, 1300);

setTimeout(() => {
  console.log("=== 15. 실행 순서 예측 연습 ===\n");

  console.log("다음 코드의 출력 순서를 예측하세요:");
  console.log(`
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');

// 정답: A, D, C, B
`);

  console.log("\n복잡한 패턴:");
  console.log(`
console.log('1');

setTimeout(() => {
  console.log('2');
  Promise.resolve().then(() => console.log('3'));
}, 0);

Promise.resolve()
  .then(() => {
    console.log('4');
    setTimeout(() => console.log('5'), 0);
  })
  .then(() => console.log('6'));

console.log('7');

// 정답: 1, 7, 4, 6, 2, 3, 5
`);
}, 1400);

// 브라우저 전용 코드 (requestAnimationFrame)
if (typeof window !== "undefined") {
  setTimeout(() => {
    console.log("=== 16. requestAnimationFrame 실행 순서 ===\n");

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
  }, 1500);
}

console.log("\n💡 이벤트 루프 실행 순서 요약:");
console.log("1. 동기 코드 (Call Stack)");
console.log("2. 마이크로태스크 (Promise, queueMicrotask) - 모두 실행");
console.log("3. 렌더링 (requestAnimationFrame) - 브라우저");
console.log("4. 매크로태스크 (setTimeout, setInterval) - 하나씩 실행");

