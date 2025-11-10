/**
 * 01. 런타임 메인스레드 - 실습 예제
 *
 * 이 파일을 Node.js나 브라우저 콘솔에서 실행해보세요!
 */

console.log("=== 1. 싱글 스레드 동작 확인 ===");

// 동기적으로 실행되는 코드
console.log("첫 번째");
console.log("두 번째");
console.log("세 번째");

// 결과: 순차적으로 실행됨
// 첫 번째 → 두 번째 → 세 번째

console.log("\n=== 2. 블로킹 예제 (메인 스레드 차단) ===");

function heavyTask() {
  console.log("무거운 작업 시작...");

  // 5억 번 반복 (메인 스레드를 차단)
  let count = 0;
  for (let i = 0; i < 500000000; i++) {
    count++;
  }

  console.log("무거운 작업 완료!", count);
}

console.log("작업 전");
heavyTask(); // 이 작업이 끝날 때까지 다른 일을 못 함
console.log("작업 후");

// 주의: 브라우저에서 실행하면 화면이 멈출 수 있습니다!

console.log("\n=== 3. 비동기로 해결하기 ===");

function nonBlockingTask() {
  console.log("비동기 작업 시작...");

  setTimeout(() => {
    console.log("비동기 작업 완료!");
  }, 2000);

  console.log("비동기 작업 요청 완료 (백그라운드에서 실행 중)");
}

console.log("작업 전");
nonBlockingTask();
console.log("작업 후 - 다른 작업 계속 가능!");

// 결과 순서:
// 작업 전
// 비동기 작업 시작...
// 비동기 작업 요청 완료 (백그라운드에서 실행 중)
// 작업 후 - 다른 작업 계속 가능!
// (2초 후) 비동기 작업 완료!

console.log("\n=== 4. 메인 스레드의 실행 순서 ===");

console.log("1. 동기 코드 시작");

setTimeout(() => {
  console.log("4. 타이머 콜백 (비동기)");
}, 0); // 0초 후에도 비동기!

Promise.resolve().then(() => {
  console.log("3. Promise (마이크로태스크)");
});

console.log("2. 동기 코드 끝");

// 실행 순서:
// 1. 동기 코드 시작
// 2. 동기 코드 끝
// 3. Promise (마이크로태스크)
// 4. 타이머 콜백 (비동기)

// 왜 이런 순서일까? → 이벤트 루프 때문!

console.log("\n=== 5. 실제 사용 예제: 사용자 입력 처리 ===");

// 브라우저 환경에서만 동작하는 예제 (참고용)
/*
// HTML: <button id="myButton">클릭하세요</button>

const button = document.getElementById('myButton');

button.addEventListener('click', function() {
  console.log('버튼 클릭됨!');
  
  // 만약 여기서 무거운 작업을 하면?
  for (let i = 0; i < 1000000000; i++) {
    // 메인 스레드가 차단되어 화면이 멈춤
  }
  
  console.log('처리 완료');
});

// 해결책: 비동기 처리나 청크 분할
button.addEventListener('click', async function() {
  console.log('버튼 클릭됨!');
  
  // 작업을 작은 단위로 분할
  await processInChunks();
  
  console.log('처리 완료');
});

async function processInChunks() {
  for (let chunk = 0; chunk < 10; chunk++) {
    // 작은 작업
    for (let i = 0; i < 100000000; i++) {}
    
    // 메인 스레드에 양보
    await new Promise(resolve => setTimeout(resolve, 0));
  }
}
*/

console.log("\n=== 6. React에서의 적용 ===");

// React 컴포넌트에서의 예제 (참고용)
/*
function HeavyComponent() {
  const [data, setData] = useState([]);
  
  // ❌ 나쁜 예: 메인 스레드 차단
  const processData = () => {
    const result = [];
    for (let i = 0; i < 1000000; i++) {
      result.push(complexCalculation(i));
    }
    setData(result);
  };
  
  // ✅ 좋은 예: 비동기 처리
  const processDataAsync = async () => {
    const result = await new Promise(resolve => {
      setTimeout(() => {
        const data = [];
        for (let i = 0; i < 1000000; i++) {
          data.push(complexCalculation(i));
        }
        resolve(data);
      }, 0);
    });
    setData(result);
  };
  
  // ✅ 더 좋은 예: useMemo로 최적화
  const processedData = useMemo(() => {
    return heavyCalculation(rawData);
  }, [rawData]);
  
  return <div>{data}</div>;
}
*/

console.log("\n=== 연습 문제 ===");
console.log("다음 코드의 실행 순서를 예측해보세요:");

/*
console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => console.log('C'));

console.log('D');

// 정답: A → D → C → B
// 이유는? 03-call-stack 챕터에서 자세히 배웁니다!
*/
