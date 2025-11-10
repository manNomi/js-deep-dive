# 08. 화살표 함수와 일반 함수

## 📌 핵심 개념

**화살표 함수(Arrow Function)**는 ES6에서 도입된 함수 표현 방식으로, 일반 함수와는 다른 특성을 가집니다. 단순히 문법만 간결한 것이 아니라, **this 바인딩**, **arguments**, **생성자 사용** 등에서 중요한 차이가 있습니다.

## 🎯 학습 목표

- 화살표 함수와 일반 함수의 차이점 이해하기
- 언제 화살표 함수를 사용해야 하는지 파악하기
- React에서 화살표 함수를 활용하는 방법 학습하기

## 📖 상세 설명

### 1. 문법 비교

```javascript
// 일반 함수
function add(a, b) {
  return a + b;
}

const add = function (a, b) {
  return a + b;
};

// 화살표 함수
const add = (a, b) => {
  return a + b;
};

// 간결한 형태 (암시적 반환)
const add = (a, b) => a + b;
```

### 2. 주요 차이점

#### 1) this 바인딩

**일반 함수:** 호출 방식에 따라 this 결정
**화살표 함수:** 상위 스코프의 this 사용 (Lexical this)

```javascript
const obj = {
  value: 42,
  regularFunc: function () {
    console.log(this.value); // 42
  },
  arrowFunc: () => {
    console.log(this.value); // undefined
  },
};
```

#### 2) arguments 객체

**일반 함수:** arguments 객체 사용 가능
**화살표 함수:** arguments 없음 (상위 스코프의 arguments 참조)

```javascript
function regular() {
  console.log(arguments); // ✅ 가능
}

const arrow = () => {
  console.log(arguments); // ❌ ReferenceError
};
```

#### 3) 생성자 함수

**일반 함수:** new로 호출 가능
**화살표 함수:** new로 호출 불가

```javascript
function Regular() {
  this.value = 42;
}
const obj = new Regular(); // ✅ 가능

const Arrow = () => {
  this.value = 42;
};
// const obj = new Arrow();  // ❌ TypeError
```

#### 4) prototype 속성

**일반 함수:** prototype 속성 있음
**화살표 함수:** prototype 없음

```javascript
function regular() {}
console.log(regular.prototype); // ✅ 존재

const arrow = () => {};
console.log(arrow.prototype); // ❌ undefined
```

#### 5) super 키워드

**일반 함수:** super 사용 가능
**화살표 함수:** super 사용 불가 (메서드로 사용 시 제한)

### 3. 언제 사용할까?

#### 화살표 함수 사용 ✅

1. **콜백 함수**

```javascript
arr.map((item) => item * 2);
setTimeout(() => console.log("Done"), 1000);
```

2. **this를 상위 스코프에서 가져와야 할 때**

```javascript
class Component {
  handleClick = () => {
    this.setState({}); // this = Component
  };
}
```

3. **간단한 함수**

```javascript
const double = (x) => x * 2;
```

#### 일반 함수 사용 ✅

1. **메서드 정의**

```javascript
const obj = {
  name: "Kim",
  greet: function () {
    // 또는 메서드 단축 구문
    console.log(this.name);
  },
};
```

2. **생성자 함수**

```javascript
function Person(name) {
  this.name = name;
}
```

3. **arguments가 필요한 경우**

```javascript
function sum() {
  return Array.from(arguments).reduce((a, b) => a + b, 0);
}
```

### 4. 메서드 단축 구문

ES6에서는 객체 메서드를 간결하게 정의할 수 있습니다.

```javascript
const obj = {
  // 메서드 단축 구문 (권장)
  greet() {
    console.log(this.name);
  },

  // 화살표 함수 (메서드로는 비권장)
  arrowGreet: () => {
    console.log(this.name); // this 문제
  },
};
```

## 💡 React와의 연결

### 클래스 컴포넌트

```javascript
class Component extends React.Component {
  // ❌ 일반 메서드 - bind 필요
  handleClick() {
    this.setState({});
  }

  // ✅ 화살표 함수 - bind 불필요
  handleClickArrow = () => {
    this.setState({});
  }

  render() {
    return (
      <>
        <button onClick={this.handleClick.bind(this)}>
        <button onClick={this.handleClickArrow}>
      </>
    );
  }
}
```

### 함수 컴포넌트

```javascript
function Component() {
  // ✅ 화살표 함수로 이벤트 핸들러 정의
  const handleClick = () => {
    console.log("Clicked");
  };

  return <button onClick={handleClick}>Click</button>;
}
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 화살표 함수와 일반 함수의 5가지 차이를 설명할 수 있나요?
- [ ] 언제 화살표 함수를 사용하고, 언제 일반 함수를 사용해야 하는지 알고 있나요?
- [ ] React에서 화살표 함수가 유용한 이유를 이해했나요?

## 📚 더 공부하기

- [MDN - Arrow Functions](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [ES6 In Depth: Arrow functions](https://hacks.mozilla.org/2015/06/es6-in-depth-arrow-functions/)
