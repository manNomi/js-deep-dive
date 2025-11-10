# 05. 실행 컨텍스트

## 📌 핵심 개념

**실행 컨텍스트(Execution Context)**는 JavaScript 코드가 실행되는 **환경**입니다. 변수, 함수, this 등의 정보를 포함하며, 코드의 실행 순서와 스코프를 결정합니다.

## 🎯 학습 목표

- 실행 컨텍스트의 구조와 생성 과정 이해하기
- 실행 컨텍스트 스택의 동작 원리 파악하기
- 호이스팅, 스코프, this가 어떻게 결정되는지 이해하기
- 렉시컬 환경(Lexical Environment)의 역할 알기

## 📖 상세 설명

### 1. 실행 컨텍스트란?

코드를 실행하는 데 필요한 **모든 정보를 담은 객체**입니다.

#### 실행 컨텍스트가 담는 정보

- **변수**: var, let, const로 선언한 변수
- **함수**: 함수 선언문
- **this**: this 바인딩
- **외부 환경 참조**: 스코프 체인을 위한 참조

### 2. 실행 컨텍스트의 종류

#### 1) 전역 실행 컨텍스트 (Global Execution Context)

- 코드가 실행되면 가장 먼저 생성
- 단 하나만 존재
- 전역 객체(window, global) 생성

#### 2) 함수 실행 컨텍스트 (Function Execution Context)

- 함수가 호출될 때마다 생성
- 함수마다 독립적인 컨텍스트

#### 3) Eval 실행 컨텍스트

- eval() 함수 내에서 실행되는 코드의 컨텍스트

### 3. 실행 컨텍스트의 구조

```javascript
ExecutionContext = {
  // 1. 렉시컬 환경
  LexicalEnvironment: {
    EnvironmentRecord: {
      // 변수, 함수 선언 저장
    },
    OuterEnvironmentReference: {
      // 외부 환경 참조 (스코프 체인)
    },
  },

  // 2. 변수 환경 (초기에는 렉시컬 환경과 동일)
  VariableEnvironment: {
    // var로 선언된 변수
  },

  // 3. this 바인딩
  ThisBinding: {
    // this 값
  },
};
```

### 4. 실행 컨텍스트의 생성 과정

#### Phase 1: 생성 단계 (Creation Phase)

1. **렉시컬 환경 생성**

   - 환경 레코드 생성
   - 외부 환경 참조 결정

2. **this 바인딩**

   - this 값 결정

3. **호이스팅**
   - 변수와 함수 선언을 메모리에 저장
   - var: undefined로 초기화
   - let/const: 초기화하지 않음 (TDZ)
   - 함수 선언문: 전체를 메모리에 저장

#### Phase 2: 실행 단계 (Execution Phase)

- 코드를 한 줄씩 실행
- 변수에 값을 할당
- 함수를 호출

### 5. 실행 컨텍스트 스택 (Call Stack)

실행 컨텍스트가 쌓이는 스택입니다.

```javascript
function first() {
  console.log("first");
  second();
}

function second() {
  console.log("second");
  third();
}

function third() {
  console.log("third");
}

first();
```

**실행 컨텍스트 스택 변화:**

```
1. [Global EC]
2. [Global EC, first() EC]
3. [Global EC, first() EC, second() EC]
4. [Global EC, first() EC, second() EC, third() EC]
5. [Global EC, first() EC, second() EC]
6. [Global EC, first() EC]
7. [Global EC]
```

### 6. 렉시컬 환경 (Lexical Environment)

#### 환경 레코드 (Environment Record)

- **선언적 환경 레코드**: let, const, 함수 선언
- **객체 환경 레코드**: var, 전역 객체

#### 외부 환경 참조 (Outer Environment Reference)

- 상위 스코프를 참조
- 스코프 체인의 핵심

### 7. 호이스팅과의 관계

호이스팅은 실행 컨텍스트 생성 단계에서 발생합니다.

```javascript
console.log(a); // undefined (var는 호이스팅됨)
var a = 10;

console.log(b); // ReferenceError (let은 TDZ)
let b = 20;

sayHello(); // 'Hello!' (함수 선언문은 전체가 호이스팅)
function sayHello() {
  console.log("Hello!");
}
```

### 8. 클로저와의 관계

클로저는 **외부 환경 참조**를 통해 만들어집니다.

```javascript
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter(); // 1
counter(); // 2

// inner() 함수의 실행 컨텍스트는
// outer()의 렉시컬 환경을 참조 (클로저)
```

## 💡 React와의 연결

React의 함수 컴포넌트도 실행 컨텍스트를 가집니다:

```javascript
function Component() {
  // 컴포넌트 실행 컨텍스트 생성
  const [state, setState] = useState(0);

  useEffect(() => {
    // Effect 실행 컨텍스트
    // 컴포넌트의 렉시컬 환경 참조 (클로저)
  }, []);

  return <div>{state}</div>;
}
```

**핵심:**

- 각 렌더링마다 새로운 실행 컨텍스트 생성
- useEffect의 클로저는 특정 렌더링의 컨텍스트를 기억
- 이것이 "stale closure" 문제의 원인

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 실행 컨텍스트의 3가지 구성 요소를 설명할 수 있나요?
- [ ] 실행 컨텍스트의 생성 단계와 실행 단계를 구분할 수 있나요?
- [ ] 실행 컨텍스트 스택의 동작을 이해했나요?
- [ ] 렉시컬 환경의 역할을 알고 있나요?
- [ ] 호이스팅이 실행 컨텍스트와 어떤 관련이 있는지 이해했나요?

## 📚 더 공부하기

- [MDN - Execution Context](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this#execution_context)
- [ECMA-262 스펙](https://tc39.es/ecma262/#sec-execution-contexts)
