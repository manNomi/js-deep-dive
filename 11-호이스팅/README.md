# 10. 호이스팅

## 📌 핵심 개념

**호이스팅(Hoisting)**은 변수와 함수 선언이 코드의 최상단으로 "끌어올려지는" 것처럼 동작하는 JavaScript의 특성입니다. 실제로는 **실행 컨텍스트 생성 단계**에서 선언이 메모리에 먼저 등록되기 때문입니다.

## 🎯 학습 목표

- 호이스팅의 동작 원리 이해하기
- var, let, const의 호이스팅 차이 파악하기
- 함수 선언문과 함수 표현식의 호이스팅 차이 이해하기
- TDZ(Temporal Dead Zone) 개념 학습하기

## 📖 상세 설명

### 1. 호이스팅이란?

선언이 해당 스코프의 최상단으로 끌어올려지는 현상

```javascript
console.log(name); // undefined (에러 아님!)
var name = "Kim";
```

**실제 동작:**

```javascript
var name; // 선언이 끌어올려짐
console.log(name); // undefined
name = "Kim"; // 할당은 원래 위치
```

### 2. var 호이스팅

**특징:**

- 선언 + undefined로 초기화
- 함수 스코프

```javascript
function example() {
  console.log(x); // undefined
  var x = 10;
  console.log(x); // 10
}
```

### 3. let/const 호이스팅

**특징:**

- 선언만 호이스팅 (초기화 안됨)
- 블록 스코프
- TDZ(Temporal Dead Zone) 발생

```javascript
console.log(x); // ReferenceError
let x = 10;
```

**TDZ:**

```javascript
{
  // TDZ 시작
  console.log(x); // ❌ ReferenceError

  let x = 10; // TDZ 끝
  console.log(x); // ✅ 10
}
```

### 4. 함수 호이스팅

#### 함수 선언문

**전체가 호이스팅됨**

```javascript
sayHello(); // 'Hello!' (정상 동작)

function sayHello() {
  console.log("Hello!");
}
```

#### 함수 표현식

**변수만 호이스팅됨**

```javascript
sayHi(); // TypeError: sayHi is not a function

var sayHi = function () {
  console.log("Hi!");
};
```

### 5. 호이스팅 우선순위

1. **함수 선언** (최우선)
2. **변수 선언** (함수가 있으면 무시)
3. **변수 할당** (실행 시점)

```javascript
console.log(foo); // function

var foo = "variable";

function foo() {
  return "function";
}

console.log(foo); // 'variable'
```

### 6. 실행 컨텍스트와의 관계

호이스팅은 **생성 단계**의 결과입니다.

```
생성 단계:
1. 함수 선언 처리
2. 변수 선언 처리 (undefined로 초기화)

실행 단계:
1. 코드 실행
2. 변수에 값 할당
```

### 7. 클래스 호이스팅

클래스도 호이스팅되지만 **TDZ**가 적용됩니다.

```javascript
const p = new Person(); // ReferenceError

class Person {
  constructor(name) {
    this.name = name;
  }
}
```

### 8. import 호이스팅

import는 **가장 먼저** 처리됩니다.

```javascript
sayHello(); // 정상 동작

import { sayHello } from "./utils";
```

## 💡 React와의 연결

### 함수 컴포넌트

```javascript
// ✅ 함수 선언문 - 호이스팅됨
function Component() {
  return <div>Hello</div>;
}

export default Component;

// ❌ 함수 표현식 - 사용 전에 선언 필요
export default function() {
  return <Component />;  // 여기서 정의 전에 사용 불가
}

const Component = () => {
  return <div>Hello</div>;
};
```

### 커스텀 훅

```javascript
function Component() {
  // ✅ 함수 선언문 - 호이스팅
  useCustomHook();

  function useCustomHook() {
    // 훅 로직
  }
}
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 호이스팅이 왜 발생하는지 설명할 수 있나요?
- [ ] var, let, const의 호이스팅 차이를 알고 있나요?
- [ ] TDZ가 무엇인지 이해했나요?
- [ ] 함수 선언문과 표현식의 호이스팅 차이를 알고 있나요?

## 📚 더 공부하기

- [MDN - Hoisting](https://developer.mozilla.org/ko/docs/Glossary/Hoisting)
- [MDN - Temporal Dead Zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz)
