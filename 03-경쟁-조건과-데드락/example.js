/**
 * 02. 경쟁 조건과 데드락 - 실습 예제
 */

console.log("=== 1. 경쟁 조건 (Race Condition) 발생 예제 ===");

let balance = 1000; // 계좌 잔액

// 두 번의 출금 요청이 거의 동시에 발생
function withdraw(amount) {
  // 잔액 확인 (비동기적으로)
  setTimeout(() => {
    if (balance >= amount) {
      console.log(`출금 시도: ${amount}원`);

      // 실제 출금 (약간의 지연 후)
      setTimeout(() => {
        balance -= amount;
        console.log(`출금 완료! 남은 잔액: ${balance}원`);
      }, 100);
    } else {
      console.log(`잔액 부족: ${amount}원 출금 실패`);
    }
  }, 0);
}

// 거의 동시에 두 번 출금 시도
withdraw(600);
withdraw(600);

// 문제: 두 요청 모두 balance >= 600 체크를 통과할 수 있음!
// 결과: 잔액이 -200원이 될 수 있음 (경쟁 조건!)

setTimeout(() => {
  console.log("\n=== 2. 경쟁 조건 해결 방법 1: async/await ===");

  balance = 1000; // 잔액 초기화

  // Promise로 변환
  async function withdrawSafe(amount) {
    return new Promise((resolve) => {
      if (balance >= amount) {
        balance -= amount;
        console.log(`안전한 출금 완료: ${amount}원, 잔액: ${balance}원`);
        resolve(true);
      } else {
        console.log(`잔액 부족: ${amount}원 출금 불가`);
        resolve(false);
      }
    });
  }

  // 순차적으로 실행
  async function processWithdrawals() {
    await withdrawSafe(600);
    await withdrawSafe(600);
  }

  processWithdrawals();
}, 1000);

setTimeout(() => {
  console.log("\n=== 3. 경쟁 조건 실제 예제: API 호출 ===");

  let userData = null;

  // 사용자 데이터를 가져오는 함수
  function fetchUserData(userId) {
    console.log(`API 호출 시작: User ${userId}`);

    // 네트워크 지연 시뮬레이션 (랜덤)
    const delay = Math.random() * 1000;

    setTimeout(() => {
      userData = { id: userId, name: `User ${userId}` };
      console.log(
        `API 응답 완료: User ${userId} (${delay.toFixed(0)}ms)`,
        userData
      );
    }, delay);
  }

  // 빠르게 연속으로 호출
  fetchUserData(1);
  fetchUserData(2);
  fetchUserData(3);

  // 문제: 어떤 데이터가 최종적으로 저장될지 알 수 없음!
  // 가장 늦게 응답한 데이터가 최종 값이 됨
}, 2000);

setTimeout(() => {
  console.log("\n=== 4. 해결 방법: AbortController 활용 ===");

  let currentController = null;

  function fetchUserDataSafe(userId) {
    // 이전 요청 취소
    if (currentController) {
      currentController.abort();
      console.log("이전 요청 취소됨");
    }

    // 새 컨트롤러 생성
    currentController = new AbortController();
    const signal = currentController.signal;

    console.log(`새 API 호출: User ${userId}`);

    const delay = Math.random() * 1000;

    setTimeout(() => {
      if (!signal.aborted) {
        console.log(`✅ API 응답: User ${userId} (${delay.toFixed(0)}ms)`);
      } else {
        console.log(`❌ 요청 취소됨: User ${userId}`);
      }
    }, delay);
  }

  fetchUserDataSafe(1);
  setTimeout(() => fetchUserDataSafe(2), 100);
  setTimeout(() => fetchUserDataSafe(3), 200);

  // 결과: 마지막 요청(User 3)만 완료됨
}, 4000);

setTimeout(() => {
  console.log("\n=== 5. 데드락 유사 상황 ===");

  // 두 Promise가 서로를 기다리는 상황 (실제로는 타임아웃으로 해결)
  let promiseA;
  let promiseB;

  promiseA = new Promise((resolve) => {
    console.log("Promise A: Promise B를 기다리는 중...");
    // Promise B가 완료되기를 기다림 (하지만 B도 A를 기다림)
    setTimeout(() => {
      console.log("Promise A: 타임아웃으로 해결");
      resolve("A 완료");
    }, 2000);
  });

  promiseB = new Promise((resolve) => {
    console.log("Promise B: Promise A를 기다리는 중...");
    // Promise A가 완료되기를 기다림
    setTimeout(() => {
      console.log("Promise B: 타임아웃으로 해결");
      resolve("B 완료");
    }, 2000);
  });

  // 순환 대기 상황 (Circular Wait)
  // 실제 멀티스레드였다면 데드락 발생!
}, 6000);

setTimeout(() => {
  console.log("\n=== 6. React에서의 경쟁 조건 예제 ===");

  // React 컴포넌트 시뮬레이션
  /*
  function UserProfile({ userId }) {
    const [user, setUser] = useState(null);
    
    useEffect(() => {
      // ❌ 문제: 컴포넌트가 빠르게 리렌더링되면 경쟁 조건 발생
      fetchUser(userId).then(data => {
        setUser(data); // 이전 userId의 데이터가 나중에 도착할 수 있음!
      });
    }, [userId]);
    
    // ✅ 해결: 클린업 함수로 이전 요청 무시
    useEffect(() => {
      let cancelled = false;
      
      fetchUser(userId).then(data => {
        if (!cancelled) {
          setUser(data);
        }
      });
      
      return () => {
        cancelled = true; // 클린업
      };
    }, [userId]);
    
    // ✅ 더 나은 해결: AbortController
    useEffect(() => {
      const controller = new AbortController();
      
      fetch(`/api/users/${userId}`, { signal: controller.signal })
        .then(res => res.json())
        .then(data => setUser(data))
        .catch(err => {
          if (err.name !== 'AbortError') {
            console.error(err);
          }
        });
      
      return () => controller.abort();
    }, [userId]);
  }
  */

  console.log("React 예제는 주석을 참고하세요!");
}, 9000);

setTimeout(() => {
  console.log("\n=== 7. Promise.race() - 경쟁 활용하기 ===");

  // 여러 서버 중 가장 빠른 응답 사용
  function fetchFromServer(serverName, delay) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`${serverName}의 응답 (${delay}ms)`);
      }, delay);
    });
  }

  Promise.race([
    fetchFromServer("서버1", 300),
    fetchFromServer("서버2", 500),
    fetchFromServer("서버3", 200),
  ]).then((result) => {
    console.log("가장 빠른 응답:", result);
  });

  // 타임아웃 패턴
  function fetchWithTimeout(url, timeout = 3000) {
    return Promise.race([
      fetch(url),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("타임아웃!")), timeout)
      ),
    ]);
  }

  console.log("타임아웃 패턴 함수 정의 완료");
}, 11000);

setTimeout(() => {
  console.log("\n=== 연습 문제 ===");
  console.log("다음 코드의 문제점을 찾아보세요:");

  /*
  let counter = 0;
  
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      counter++;
      console.log(counter);
    }, Math.random() * 100);
  }
  
  // 문제: counter 값이 순서대로 출력되지 않을 수 있음
  // 어떻게 해결할 수 있을까요?
  */
}, 12000);
