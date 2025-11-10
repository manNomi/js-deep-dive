# 12. 렉시컬 스코프

## 📌 핵심 개념

**렉시컬 스코프(Lexical Scope)** 또는 **정적 스코프(Static Scope)**는 함수의 스코프가 **함수가 정의된 위치**에 의해 결정되는 것을 의미합니다. JavaScript는 렉시컬 스코프를 따릅니다.

## 🎯 학습 목표

- 렉시컬 스코프와 동적 스코프의 차이 이해하기
- 렉시컬 스코프가 결정되는 시점 파악하기
- 클로저와 렉시컬 스코프의 관계 이해하기

## 📖 상세 설명

### 1. 렉시컬 스코프란?

함수의 스코프가 **함수가 정의된 위치**에 의해 결정됩니다.

```javascript
const x = 1;

function foo() {
  const x = 10;
  bar(); // bar는 어디서 정의되었나?
}

function bar() {
  console.log(x); // 1 (bar가 정의된 위치의 x)
}

foo();
```

### 2. 동적 스코프 vs 렉시컬 스코프

#### 동적 스코프 (JavaScript는 사용하지 않음)

- 함수가 **호출된 위치**에서 스코프 결정
- 실행 시점에 결정

#### 렉시컬 스코프 (JavaScript)

- 함수가 **정의된 위치**에서 스코프 결정
- 작성 시점에 결정

### 3. 렉시컬 환경

실행 컨텍스트의 렉시컬 환경은 **외부 렉시컬 환경 참조**를 가집니다.

```javascript
LexicalEnvironment = {
  EnvironmentRecord: { /* 변수 */ },
  OuterEnvironmentReference: /* 외부 렉시컬 환경 */
}
```

### 4. 클로저의 핵심

클로저는 **렉시컬 스코프** 덕분에 가능합니다.

```javascript
function outer() {
  const x = 10;

  return function inner() {
    console.log(x); // outer의 렉시컬 환경 참조
  };
}

const closure = outer();
closure(); // 10
```

## 💡 React와의 연결

### useEffect와 클로저

```javascript
function Component() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // 이 함수는 정의 시점의 count를 캡처 (렉시컬 스코프)
    const timer = setInterval(() => {
      console.log(count); // 항상 0 (stale closure)
    }, 1000);

    return () => clearInterval(timer);
  }, []); // count 의존성 누락
}
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 렉시컬 스코프가 무엇인지 설명할 수 있나요?
- [ ] 함수의 스코프가 언제 결정되는지 알고 있나요?
- [ ] 클로저와 렉시컬 스코프의 관계를 이해했나요?

## 📚 더 공부하기

- [MDN - Closures](https://developer.mozilla.org/ko/docs/Web/JavaScript/Closures)
- [You Don't Know JS - Scope & Closures](https://github.com/getify/You-Dont-Know-JS/tree/1st-ed/scope%20%26%20closures)
