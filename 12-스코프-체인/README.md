# 11. 스코프 체인

## 📌 핵심 개념

**스코프 체인(Scope Chain)**은 변수를 검색할 때 따라가는 스코프의 연결고리입니다. 내부 스코프에서 외부 스코프로 차례대로 변수를 찾아가는 메커니즘입니다.

## 🎯 학습 목표

- 스코프 체인의 동작 원리 이해하기
- 스코프 체인이 어떻게 형성되는지 파악하기
- 클로저와 스코프 체인의 관계 이해하기

## 📖 상세 설명

### 1. 스코프란?

**스코프(Scope)**: 변수에 접근할 수 있는 유효 범위

#### 스코프의 종류

1. **전역 스코프**: 어디서나 접근 가능
2. **함수 스코프**: 함수 내부에서만 접근 가능
3. **블록 스코프**: {} 블록 내부에서만 접근 가능 (let/const)

### 2. 스코프 체인이란?

변수를 찾을 때 **현재 스코프 → 외부 스코프 → ... → 전역 스코프** 순으로 검색하는 메커니즘

```javascript
const global = "global";

function outer() {
  const outerVar = "outer";

  function inner() {
    const innerVar = "inner";
    console.log(innerVar); // 1. inner scope
    console.log(outerVar); // 2. outer scope
    console.log(global); // 3. global scope
  }
}
```

**스코프 체인:**

```
inner scope → outer scope → global scope
```

### 3. 스코프 체인 형성

스코프 체인은 **함수가 정의될 때** 결정됩니다 (렉시컬 스코프).

```javascript
const x = 1;

function foo() {
  const x = 10;
  bar();
}

function bar() {
  console.log(x); // 1 (bar가 정의된 위치의 스코프)
}

foo();
```

### 4. 외부 환경 참조

실행 컨텍스트는 **외부 렉시컬 환경에 대한 참조**를 가집니다.

```javascript
LexicalEnvironment = {
  EnvironmentRecord: {
    /* 변수 저장 */
  },
  OuterEnvironmentReference: ParentLexicalEnvironment,
};
```

### 5. 변수 섀도잉 (Shadowing)

내부 스코프의 변수가 외부 스코프의 같은 이름 변수를 가립니다.

```javascript
const x = "global";

function outer() {
  const x = "outer";

  function inner() {
    const x = "inner";
    console.log(x); // 'inner' (가장 가까운 스코프)
  }

  inner();
}
```

### 6. 스코프 체인과 성능

스코프 체인이 길수록 변수 검색 시간이 증가합니다.

```javascript
// ❌ 느림
function deep() {
  function level1() {
    function level2() {
      function level3() {
        console.log(globalVar); // 4단계 탐색
      }
    }
  }
}

// ✅ 빠름 - 지역 변수에 저장
function better() {
  const local = globalVar; // 1번만 탐색
  console.log(local); // 지역 변수 사용
}
```

## 💡 React와의 연결

### 클로저와 스코프 체인

```javascript
function Component() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // 스코프 체인을 통해 count 접근
    console.log(count);
  }, [count]);

  const handleClick = () => {
    // 스코프 체인을 통해 setCount 접근
    setCount(count + 1);
  };
}
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 스코프 체인이 어떻게 동작하는지 설명할 수 있나요?
- [ ] 변수 섀도잉이 무엇인지 알고 있나요?
- [ ] 스코프 체인이 성능에 미치는 영향을 이해했나요?

## 📚 더 공부하기

- [MDN - Scope](https://developer.mozilla.org/ko/docs/Glossary/Scope)
