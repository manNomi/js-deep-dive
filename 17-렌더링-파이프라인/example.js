// ============================================
// 17. 렌더링 파이프라인 - 실습 예제
// ============================================

console.log("=== 1. 렌더링 파이프라인 기본 개념 ===\n");

console.log("렌더링 파이프라인 단계:");
console.log("1. HTML 파싱 → DOM 생성");
console.log("2. CSS 파싱 → CSSOM 생성");
console.log("3. DOM + CSSOM → 렌더 트리");
console.log("4. 레이아웃 (Reflow) - 위치와 크기 계산");
console.log("5. 페인트 (Repaint) - 픽셀로 그리기");
console.log("6. 합성 (Composite) - 레이어 합치기\n");

console.log("=== 2. Reflow를 트리거하는 속성 ===\n");

const reflowProperties = [
  "width, height",
  "margin, padding",
  "border",
  "position",
  "display",
  "font-size",
  "top, right, bottom, left",
];

console.log("Reflow를 발생시키는 CSS 속성들:");
reflowProperties.forEach((prop) => console.log(`- ${prop}`));
console.log();

console.log("=== 3. Repaint만 트리거하는 속성 ===\n");

const repaintProperties = [
  "color",
  "background-color",
  "visibility",
  "outline",
  "box-shadow",
];

console.log("Repaint만 발생시키는 CSS 속성들:");
repaintProperties.forEach((prop) => console.log(`- ${prop}`));
console.log();

console.log("=== 4. Composite만 트리거하는 속성 (가장 빠름) ===\n");

const compositeProperties = ["transform", "opacity"];

console.log("Composite만 발생시키는 CSS 속성들 (GPU 가속):");
compositeProperties.forEach((prop) => console.log(`- ${prop}`));
console.log();

console.log("=== 5. 레이아웃 정보 읽기 (Forced Reflow) ===\n");

const layoutProperties = [
  "offsetWidth, offsetHeight",
  "offsetTop, offsetLeft",
  "clientWidth, clientHeight",
  "scrollWidth, scrollHeight",
  "getComputedStyle()",
  "getBoundingClientRect()",
];

console.log("레이아웃을 강제로 발생시키는 읽기 작업:");
layoutProperties.forEach((prop) => console.log(`- ${prop}`));
console.log();

console.log("=== 6. 배치 업데이트 예제 ===\n");

// 시뮬레이션을 위한 가상 엘리먼트
class VirtualElement {
  constructor() {
    this._width = 0;
    this._height = 0;
    this.reflows = 0;
  }

  get offsetWidth() {
    console.log("  → Reflow 발생 (읽기)");
    this.reflows++;
    return this._width;
  }

  get offsetHeight() {
    console.log("  → Reflow 발생 (읽기)");
    this.reflows++;
    return this._height;
  }

  set width(value) {
    console.log(`  → Reflow 발생 (width 변경: ${value})`);
    this.reflows++;
    this._width = value;
  }

  set height(value) {
    console.log(`  → Reflow 발생 (height 변경: ${value})`);
    this.reflows++;
    this._height = value;
  }
}

// ❌ 나쁜 방법 - 읽기/쓰기 섞임
console.log("❌ 나쁜 방법 (읽기/쓰기 섞임):");
const badElement = new VirtualElement();

badElement.width = 100;
const w1 = badElement.offsetWidth;

badElement.height = 100;
const h1 = badElement.offsetHeight;

console.log(`총 Reflow 횟수: ${badElement.reflows}회\n`);

// ✅ 좋은 방법 - 읽기 먼저, 쓰기 나중에
console.log("✅ 좋은 방법 (읽기 먼저, 쓰기 나중에):");
const goodElement = new VirtualElement();

// 읽기 먼저
const w2 = goodElement.offsetWidth;
const h2 = goodElement.offsetHeight;

// 쓰기는 나중에
goodElement.width = 100;
goodElement.height = 100;

console.log(`총 Reflow 횟수: ${goodElement.reflows}회\n`);

console.log("=== 7. DocumentFragment 사용 ===\n");

console.log("DocumentFragment로 DOM 업데이트 최소화:");
console.log(`
// ❌ 나쁜 방법 - 100번 렌더링
for (let i = 0; i < 100; i++) {
  const li = document.createElement('li');
  list.appendChild(li);  // 매번 DOM 업데이트
}

// ✅ 좋은 방법 - 1번 렌더링
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
  const li = document.createElement('li');
  fragment.appendChild(li);
}
list.appendChild(fragment);  // 한 번에 업데이트
`);

console.log("=== 8. CSS 클래스 활용 ===\n");

console.log("CSS 클래스로 여러 스타일 한 번에 적용:");
console.log(`
// ❌ 나쁜 방법 - 4번 Reflow
element.style.width = '100px';
element.style.height = '100px';
element.style.backgroundColor = 'red';
element.style.color = 'white';

// ✅ 좋은 방법 - 1번 Reflow
element.className = 'box-style';

// CSS
.box-style {
  width: 100px;
  height: 100px;
  background-color: red;
  color: white;
}
`);

console.log("=== 9. transform vs position 비교 ===\n");

console.log("애니메이션 성능 비교:");
console.log(`
// ❌ 나쁜 방법 - Reflow 발생
element.style.left = position + 'px';  // 매 프레임마다 Reflow

// ✅ 좋은 방법 - Composite만 발생
element.style.transform = \`translateX(\${position}px)\`;  // GPU 가속
`);
console.log();

console.log("=== 10. requestAnimationFrame 예제 ===\n");

let position = 0;
let frameCount = 0;
const maxFrames = 5;

function animate() {
  position += 1;
  frameCount++;

  console.log(
    `프레임 ${frameCount}: position = ${position}px (transform 사용)`
  );

  if (frameCount < maxFrames) {
    // 실제로는 requestAnimationFrame(animate) 사용
    setTimeout(animate, 16); // 약 60fps 시뮬레이션
  } else {
    console.log("애니메이션 완료\n");
    runNextExample();
  }
}

console.log("requestAnimationFrame으로 부드러운 애니메이션:");
animate();

function runNextExample() {
  console.log("=== 11. will-change 최적화 ===\n");

  console.log("will-change로 브라우저에게 미리 알림:");
  console.log(`
/* 애니메이션 시작 전 */
.box {
  will-change: transform, opacity;
}

/* 애니메이션 실행 */
.box.animating {
  transform: translateX(100px);
  opacity: 0.5;
}

/* 애니메이션 후 제거 */
.box.done {
  will-change: auto;
}
`);

  console.log("=== 12. 레이어 분리 전략 ===\n");

  console.log("GPU 가속을 위한 레이어 분리:");
  console.log(`
.gpu-accelerated {
  /* 레이어 분리를 유도하는 속성들 */
  transform: translateZ(0);
  /* 또는 */
  will-change: transform;
  /* 또는 */
  backface-visibility: hidden;
}
`);

  console.log("\n=== 13. React의 Virtual DOM 개념 ===\n");

  console.log("React가 실제 DOM 업데이트를 최소화하는 방법:");
  console.log(`
// Virtual DOM
const oldVDOM = {
  type: 'div',
  props: { children: [
    { type: 'h1', props: { children: 'Old Title' } },
    { type: 'p', props: { children: 'Content' } }
  ]}
};

const newVDOM = {
  type: 'div',
  props: { children: [
    { type: 'h1', props: { children: 'New Title' } },  // 변경됨
    { type: 'p', props: { children: 'Content' } }      // 동일
  ]}
};

// React는 h1만 실제 DOM 업데이트
// p는 재사용 (불필요한 렌더링 방지)
`);

  console.log("=== 14. useLayoutEffect vs useEffect ===\n");

  console.log("React 훅의 실행 타이밍 차이:");
  console.log(`
function Example() {
  // useEffect: 페인트 후 실행 (비동기)
  useEffect(() => {
    console.log('페인트 후 실행');
  });
  
  // useLayoutEffect: 페인트 전 실행 (동기)
  useLayoutEffect(() => {
    console.log('페인트 전 실행');
    // DOM 측정/수정 시 깜빡임 방지
  });
  
  return <div>Content</div>;
}

// 실행 순서:
// 1. 렌더링
// 2. useLayoutEffect 실행
// 3. 페인트
// 4. useEffect 실행
`);

  console.log("=== 15. 리스트 렌더링 최적화 ===\n");

  console.log("key를 사용한 효율적인 리렌더링:");
  console.log(`
// ❌ 나쁜 방법 - key 없음
{items.map((item, index) => (
  <li>{item.name}</li>  // 모든 항목 재렌더링
))}

// ✅ 좋은 방법 - key 사용
{items.map(item => (
  <li key={item.id}>{item.name}</li>  // 변경된 항목만 재렌더링
))}
`);

  console.log("=== 실습 과제 ===\n");

  console.log("1. 렌더링 성능 최적화:");
  console.log(`
// 여러 스타일 변경 시 클래스 사용
element.className = 'optimized-style';

// 애니메이션은 transform 사용
element.style.transform = 'translateX(100px)';

// 대량 DOM 업데이트는 DocumentFragment 사용
const fragment = document.createDocumentFragment();
// ... fragment에 추가
container.appendChild(fragment);
`);

  console.log("\n2. React 렌더링 최적화:");
  console.log(`
// useMemo로 계산 결과 캐싱
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// useCallback으로 함수 참조 유지
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);

// React.memo로 불필요한 리렌더링 방지
const MemoizedComponent = React.memo(Component);
`);

  console.log("\n3. 성능 측정:");
  console.log(`
// Performance API 사용
performance.mark('start');
// ... 작업 수행
performance.mark('end');
performance.measure('작업 시간', 'start', 'end');

const measure = performance.getEntriesByName('작업 시간')[0];
console.log(\`소요 시간: \${measure.duration}ms\`);
`);
}

console.log("\n💡 렌더링 최적화 핵심 원칙:");
console.log("1. Reflow 최소화 (배치 업데이트)");
console.log("2. transform/opacity 사용 (Composite만 발생)");
console.log("3. requestAnimationFrame 활용");
console.log("4. Virtual DOM 패턴 이해 (React)");
console.log("5. 불필요한 리렌더링 방지 (React.memo, useMemo)");
