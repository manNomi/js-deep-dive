# 09. 변수 객체

## 📌 핵심 개념

**변수 객체(Variable Object)**는 실행 컨텍스트가 참조하는 특별한 객체로, 변수, 함수 선언, 매개변수 등이 저장되는 곳입니다. 현대 JavaScript에서는 **환경 레코드(Environment Record)**로 대체되었지만, 개념을 이해하면 스코프와 호이스팅을 더 깊이 이해할 수 있습니다.

## 🎯 학습 목표

- 변수 객체의 개념과 역할 이해하기
- 변수 객체의 생성 과정 파악하기
- 환경 레코드와의 관계 이해하기

## 📖 상세 설명

### 1. 변수 객체란?

**변수 객체**는 실행 컨텍스트와 관련된 데이터 스코프입니다.

#### 저장되는 것들

1. **변수 선언** (var, let, const)
2. **함수 선언**
3. **함수 매개변수**

### 2. 전역 컨텍스트의 변수 객체

전역 컨텍스트의 변수 객체 = **전역 객체**

```javascript
var globalVar = "global";

// 브라우저
console.log(window.globalVar); // 'global'

// Node.js
console.log(global.globalVar); // 'global'
```

### 3. 함수 컨텍스트의 변수 객체

함수 컨텍스트의 변수 객체 = **활성 객체(Activation Object)**

```javascript
function example(param) {
  var localVar = "local";

  function innerFunc() {}
}
```

**변수 객체:**

```javascript
VariableObject = {
  param: value,
  localVar: undefined → 'local',
  innerFunc: <function>,
  arguments: [...]
}
```

### 4. 변수 객체 생성 과정

#### Phase 1: 생성 단계

1. **함수 매개변수** 생성

   - 매개변수와 인자를 매핑
   - 없으면 undefined

2. **함수 선언** 처리

   - 함수 전체를 메모리에 저장
   - 같은 이름이 있으면 덮어쓰기

3. **변수 선언** 처리
   - var: undefined로 초기화
   - let/const: 초기화하지 않음 (TDZ)
   - 같은 이름의 함수가 있으면 무시

#### Phase 2: 실행 단계

- 변수에 값을 할당
- 코드 실행

### 5. 호이스팅과의 관계

호이스팅은 **변수 객체 생성 단계**의 결과입니다.

```javascript
console.log(foo); // undefined (호이스팅)
var foo = 10;

console.log(bar); // function (호이스팅)
function bar() {}
```

**이유:** 생성 단계에서 변수 객체에 이미 등록되어 있기 때문

### 6. 현대적 개념: 환경 레코드

ES6 이후, 변수 객체는 **환경 레코드**로 개념이 변경되었습니다.

```javascript
EnvironmentRecord = {
  // 선언적 환경 레코드 (let, const, 함수)
  DeclarativeEnvironmentRecord: {
    letVariable: <uninitialized>,
    constVariable: <uninitialized>,
    functionDeclaration: <function>
  },

  // 객체 환경 레코드 (var, 전역)
  ObjectEnvironmentRecord: {
    varVariable: undefined
  }
}
```

### 7. var vs let/const의 저장 위치

```javascript
function example() {
  var varVariable = "var"; // Variable Environment
  let letVariable = "let"; // Lexical Environment
  const constVariable = "const"; // Lexical Environment
}
```

**차이점:**

- `var`: Variable Environment (변수 환경)
- `let/const`: Lexical Environment (렉시컬 환경)

## 💡 React와의 연결

React 컴포넌트도 함수이므로 변수 객체/환경 레코드를 가집니다:

```javascript
function Component({ userId }) {
  // 컴포넌트의 환경 레코드에 저장
  const [state, setState] = useState(0);
  const value = useMemo(() => compute(), []);

  useEffect(() => {
    // Effect의 환경 레코드는 컴포넌트의 환경을 참조
  }, []);
}
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 변수 객체에 무엇이 저장되는지 알고 있나요?
- [ ] 변수 객체의 생성 과정을 이해했나요?
- [ ] 호이스팅이 변수 객체와 어떤 관련이 있는지 알고 있나요?
- [ ] 환경 레코드가 무엇인지 이해했나요?

## 📚 더 공부하기

- [ECMA-262 스펙 - Environment Records](https://tc39.es/ecma262/#sec-environment-records)
