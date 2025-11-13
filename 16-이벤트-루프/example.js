// ============================================
// 16. 이벤트 루프 - 실습 예제
// ============================================

console.log("=== 1. 기본 이벤트 루프 동작 ===\n");

console.log("1. 동기 코드 시작");

setTimeout(() => {
  console.log("4. setTimeout (매크로태스크)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (마이크로태스크)");
});

console.log("2. 동기 코드 끝");
console.log();

// 출력 순서:
// 1. 동기 코드 시작
// 2. 동기 코드 끝
// 3. Promise (마이크로태스크)
// 4. setTimeout (매크로태스크)

setTimeout(() => {
  console.log("=== 2. 콜 스택 실행 ===\n");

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
  console.log();
}, 100);

setTimeout(() => {
  console.log("=== 3. 매크로태스크 큐 ===\n");

  console.log("시작");

  setTimeout(() => {
    console.log("타임아웃 1");
  }, 0);

  setTimeout(() => {
    console.log("타임아웃 2");
  }, 0);

  console.log("끝");
  console.log();
}, 200);

setTimeout(() => {
  console.log("=== 4. 마이크로태스크 우선순위 ===\n");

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
  console.log();
}, 300);

setTimeout(() => {
  console.log("=== 5. 복잡한 실행 순서 ===\n");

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
}, 400);

setTimeout(() => {
  console.log("=== 6. 여러 Promise 체이닝 ===\n");

  Promise.resolve()
    .then(() => {
      console.log("Promise 1");
      return "결과 1";
    })
    .then((result) => {
      console.log("Promise 2:", result);
      return "결과 2";
    })
    .then((result) => {
      console.log("Promise 3:", result);
    });

  console.log("동기 코드");
  console.log();
}, 500);

setTimeout(() => {
  console.log("=== 7. queueMicrotask ===\n");

  console.log("시작");

  setTimeout(() => console.log("setTimeout"), 0);

  queueMicrotask(() => {
    console.log("queueMicrotask");
  });

  Promise.resolve().then(() => console.log("Promise"));

  console.log("끝");
  console.log();
}, 600);

setTimeout(() => {
  console.log("=== 8. 중첩된 setTimeout ===\n");

  console.log("외부 시작");

  setTimeout(() => {
    console.log("첫 번째 타임아웃");

    setTimeout(() => {
      console.log("두 번째 타임아웃 (중첩)");
    }, 0);

    Promise.resolve().then(() => {
      console.log("Promise (첫 번째 타임아웃 내부)");
    });
  }, 0);

  console.log("외부 끝");
  console.log();
}, 700);

setTimeout(() => {
  console.log("=== 9. async/await와 이벤트 루프 ===\n");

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
}, 800);

setTimeout(() => {
  console.log("=== 10. Promise.all과 이벤트 루프 ===\n");

  const promise1 = Promise.resolve("첫 번째");
  const promise2 = Promise.resolve("두 번째");
  const promise3 = Promise.resolve("세 번째");

  console.log("Promise.all 시작");

  Promise.all([promise1, promise2, promise3]).then((results) => {
    console.log("모든 Promise 완료:", results);
  });

  console.log("동기 코드 끝");
  console.log();
}, 900);

setTimeout(() => {
  console.log("=== 11. 블로킹 vs 논블로킹 ===\n");

  // 논블로킹 코드
  console.log("논블로킹 시작");

  setTimeout(() => {
    console.log("비동기 작업 완료");
  }, 50);

  console.log("논블로킹 끝 (바로 실행)");
  console.log();
}, 1000);

setTimeout(() => {
  console.log("=== 12. 실행 순서 퀴즈 ===\n");

  console.log("A");

  setTimeout(() => console.log("B"), 0);

  Promise.resolve()
    .then(() => console.log("C"))
    .then(() => console.log("D"));

  console.log("E");

  // 정답: A, E, C, D, B
  console.log();
}, 1100);

setTimeout(() => {
  console.log("=== 13. 더 복잡한 퀴즈 ===\n");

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
}, 1200);

setTimeout(() => {
  console.log("=== 14. 마이크로태스크 연쇄 ===\n");

  Promise.resolve()
    .then(() => {
      console.log("첫 번째 then");
      return Promise.resolve();
    })
    .then(() => {
      console.log("두 번째 then");
    })
    .then(() => {
      console.log("세 번째 then");
    });

  setTimeout(() => {
    console.log("매크로태스크");
  }, 0);

  console.log("동기 코드");
  console.log();
}, 1300);

setTimeout(() => {
  console.log("=== 15. React 패턴: State 배칭 시뮬레이션 ===\n");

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
}, 1400);

setTimeout(() => {
  console.log("=== 실습 과제 ===\n");

  console.log("1. 다음 코드의 출력 순서를 예측하세요:");
  console.log(`
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');

// 정답: A, D, C, B
`);

  console.log("\n2. async/await 실행 순서:");
  console.log(`
async function test() {
  console.log('1');
  await Promise.resolve();
  console.log('2');
}

console.log('3');
test();
console.log('4');

// 정답: 3, 1, 4, 2
`);

  console.log("\n3. 복잡한 패턴:");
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
}, 1500);

// 브라우저 전용 코드 (requestAnimationFrame)
if (typeof window !== "undefined") {
  setTimeout(() => {
    console.log("=== 16. requestAnimationFrame ===\n");

    console.log("시작");

    setTimeout(() => console.log("setTimeout"), 0);

    Promise.resolve().then(() => console.log("Promise"));

    requestAnimationFrame(() => {
      console.log("requestAnimationFrame");
    });

    console.log("끝");
  }, 1600);
}

console.log("\n💡 팁: 이벤트 루프 실행 순서");
console.log("1. 동기 코드 (콜 스택)");
console.log("2. 마이크로태스크 (Promise, queueMicrotask)");
console.log("3. 렌더링 (requestAnimationFrame)");
console.log("4. 매크로태스크 (setTimeout, setInterval)");
