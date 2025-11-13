# 17. 렌더링 파이프라인

## 📌 핵심 개념

**렌더링 파이프라인(Rendering Pipeline)**은 브라우저가 HTML, CSS, JavaScript를 화면에 표시하는 과정입니다.

주요 단계:

1. **DOM 생성** - HTML 파싱
2. **CSSOM 생성** - CSS 파싱
3. **렌더 트리 구성** - DOM + CSSOM 결합
4. **레이아웃(Reflow)** - 요소의 크기와 위치 계산
5. **페인트(Repaint)** - 픽셀로 그리기
6. **합성(Composite)** - 레이어 합치기

## 🎯 학습 목표

- [ ] 브라우저 렌더링 파이프라인의 각 단계 이해하기
- [ ] Reflow와 Repaint의 차이 파악하기
- [ ] 렌더링 성능 최적화 방법 익히기
- [ ] React에서 렌더링 최적화 적용하기

## 📖 상세 설명

### 1. 렌더링 파이프라인 전체 흐름

```
HTML → DOM Tree
               ↘
                Render Tree → Layout → Paint → Composite
               ↗
CSS  → CSSOM Tree
```

**단계별 설명:**

```javascript
// 1. HTML 파싱 → DOM 생성
<div class="container">
  <h1>제목</h1>
  <p>내용</p>
</div>

// 2. CSS 파싱 → CSSOM 생성
.container { width: 100%; }
h1 { font-size: 24px; }
p { color: blue; }

// 3. 렌더 트리 = DOM + CSSOM
// (display: none인 요소는 제외)

// 4. 레이아웃 - 위치와 크기 계산
// 5. 페인트 - 픽셀로 그리기
// 6. 합성 - 레이어 합치기
```

### 2. DOM 생성 과정

```html
<!DOCTYPE html>
<html>
  <head>
    <title>페이지</title>
  </head>
  <body>
    <div id="app">
      <h1>제목</h1>
      <p>내용</p>
    </div>
  </body>
</html>
```

**DOM 트리:**

```
Document
  └─ html
      ├─ head
      │   └─ title
      │       └─ "페이지"
      └─ body
          └─ div#app
              ├─ h1
              │   └─ "제목"
              └─ p
                  └─ "내용"
```

### 3. CSSOM 생성

```css
body {
  margin: 0;
  font-family: Arial;
}

#app {
  width: 100%;
  padding: 20px;
}

h1 {
  color: #333;
  font-size: 24px;
}
```

**CSSOM 트리:**

```
body
  ├─ margin: 0
  └─ font-family: Arial
      └─ #app
          ├─ width: 100%
          └─ padding: 20px
              └─ h1
                  ├─ color: #333
                  └─ font-size: 24px
```

### 4. 렌더 트리 구성

```javascript
// DOM + CSSOM = 렌더 트리

// ❌ 렌더 트리에 포함되지 않는 요소:
// - display: none
// - <head>, <script>, <meta> 등
// - visibility: hidden (공간은 차지하므로 레이아웃에는 포함)

<div style="display: none">숨김</div>  // 렌더 트리에서 제외
<div style="visibility: hidden">투명</div>  // 렌더 트리에 포함
```

### 5. 레이아웃 (Reflow)

**위치와 크기를 계산하는 단계**

```javascript
// 레이아웃을 트리거하는 작업:
element.style.width = "100px"; // 크기 변경
element.style.margin = "10px"; // 여백 변경
element.style.padding = "20px"; // 패딩 변경
element.style.position = "absolute"; // 위치 변경
element.style.fontSize = "16px"; // 폰트 크기 변경

// 레이아웃 정보를 읽을 때도 발생:
const height = element.offsetHeight;
const width = element.offsetWidth;
const top = element.offsetTop;
```

**레이아웃 비용:**

- 매우 비싼 연산 (전체 또는 일부 렌더 트리 재계산)
- 하위 요소에도 영향

### 6. 페인트 (Repaint)

**픽셀을 그리는 단계**

```javascript
// 페인트만 트리거하는 작업:
element.style.color = "red"; // 색상 변경
element.style.backgroundColor = "blue"; // 배경색 변경
element.style.visibility = "hidden"; // 가시성 변경
element.style.outline = "1px solid"; // 외곽선 변경

// 레이아웃은 발생하지 않음 (위치/크기 변경 없음)
```

### 7. 합성 (Composite)

**레이어를 합치는 단계**

```javascript
// 합성만 트리거 (가장 빠름):
element.style.transform = "translateX(100px)"; // 변형
element.style.opacity = "0.5"; // 투명도

// GPU 가속 사용 가능
// 레이아웃, 페인트 생략 가능
```

### 8. 렌더링 최적화

#### 배치 업데이트 (Batch Update)

```javascript
// ❌ 나쁜 방법 - 여러 번 레이아웃 발생
const element = document.getElementById("box");

element.style.width = "100px"; // 레이아웃
const width = element.offsetWidth; // 레이아웃

element.style.height = "100px"; // 레이아웃
const height = element.offsetHeight; // 레이아웃

// ✅ 좋은 방법 - 배치 처리
const element = document.getElementById("box");

// 읽기 먼저
const width = element.offsetWidth;
const height = element.offsetHeight;

// 쓰기는 나중에
element.style.width = "100px";
element.style.height = "100px";
```

#### DocumentFragment 사용

```javascript
// ❌ 나쁜 방법 - 매번 DOM 업데이트
const list = document.getElementById("list");
for (let i = 0; i < 100; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  list.appendChild(li); // 100번 렌더링
}

// ✅ 좋은 방법 - 한 번에 업데이트
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  fragment.appendChild(li);
}
list.appendChild(fragment); // 1번만 렌더링
```

#### CSS 클래스 활용

```javascript
// ❌ 나쁜 방법 - 여러 스타일 개별 적용
element.style.width = '100px';
element.style.height = '100px';
element.style.backgroundColor = 'red';
element.style.color = 'white';

// ✅ 좋은 방법 - 클래스로 한 번에
element.className = 'box-style';

// CSS
.box-style {
  width: 100px;
  height: 100px;
  background-color: red;
  color: white;
}
```

### 9. requestAnimationFrame

```javascript
// ❌ setTimeout 사용 (프레임 타이밍 맞지 않음)
function animate() {
  element.style.left = position + "px";
  position += 1;
  setTimeout(animate, 16); // 약 60fps
}

// ✅ requestAnimationFrame (브라우저 최적화)
function animate() {
  element.style.left = position + "px";
  position += 1;
  requestAnimationFrame(animate); // 정확한 타이밍
}
requestAnimationFrame(animate);
```

### 10. will-change 속성

```css
/* 브라우저에게 변경될 속성 미리 알림 */
.animated {
  will-change: transform, opacity;
}

/* 애니메이션 후 제거 */
.animated.done {
  will-change: auto;
}
```

## 💡 React와의 연결

### 1. Virtual DOM과 렌더링

```javascript
function App() {
  const [count, setCount] = useState(0);

  // React가 Virtual DOM으로 변경 최소화
  return (
    <div>
      <h1>{count}</h1> {/* 이 부분만 실제 DOM 업데이트 */}
      <button onClick={() => setCount(count + 1)}>증가</button>
    </div>
  );
}
```

### 2. useLayoutEffect vs useEffect

```javascript
function Example() {
  const [height, setHeight] = useState(0);
  const ref = useRef(null);

  // ❌ useEffect - 페인트 후 실행 (깜빡임)
  useEffect(() => {
    setHeight(ref.current.offsetHeight);
  }, []);

  // ✅ useLayoutEffect - 페인트 전 실행 (깜빡임 없음)
  useLayoutEffect(() => {
    setHeight(ref.current.offsetHeight);
  }, []);

  return <div ref={ref}>Content</div>;
}
```

### 3. 리스트 렌더링 최적화

```javascript
// ✅ key로 효율적인 재렌더링
function List({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li> // key 필수!
      ))}
    </ul>
  );
}
```

### 4. CSS-in-JS 최적화

```javascript
import styled from "styled-components";

// ✅ 정적 스타일 (재계산 안 됨)
const Box = styled.div`
  width: 100px;
  height: 100px;
`;

// ⚠️ 동적 스타일 (props 변경 시 재계산)
const DynamicBox = styled.div`
  width: ${(props) => props.width}px;
  height: ${(props) => props.height}px;
`;
```

### 5. 대용량 리스트 가상화

```javascript
import { FixedSizeList } from "react-window";

// 보이는 항목만 렌더링
function VirtualList({ items }) {
  return (
    <FixedSizeList height={600} itemCount={items.length} itemSize={50}>
      {({ index, style }) => <div style={style}>{items[index].name}</div>}
    </FixedSizeList>
  );
}
```

## ✅ 학습 체크리스트

- [ ] 렌더링 파이프라인의 6단계를 설명할 수 있나요?
- [ ] Reflow와 Repaint의 차이를 이해하셨나요?
- [ ] 렌더링 성능 최적화 방법을 적용할 수 있나요?
- [ ] requestAnimationFrame의 용도를 아시나요?
- [ ] React의 렌더링 최적화 기법을 활용할 수 있나요?

## 🔍 실습 과제

1. Reflow를 최소화하는 배치 업데이트 코드를 작성해보세요.
2. requestAnimationFrame으로 부드러운 애니메이션을 만들어보세요.
3. React에서 useLayoutEffect를 활용해 깜빡임 없는 UI를 구현해보세요.

## 📚 더 공부하기

- [MDN - 렌더링 성능](https://developer.mozilla.org/ko/docs/Web/Performance/Rendering)
- [Google - 렌더링 성능](https://web.dev/rendering-performance/)
- [CSS Triggers](https://csstriggers.com/) - 어떤 CSS 속성이 무엇을 트리거하는지
- [React 렌더링 최적화](https://react.dev/learn/render-and-commit)
