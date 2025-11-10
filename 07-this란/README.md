# 06. this란

## 📌 핵심 개념

**this**는 함수가 **어떻게 호출되었는지**에 따라 결정되는 특별한 키워드입니다. 실행 컨텍스트가 생성될 때 this 바인딩이 결정됩니다.

## 🎯 학습 목표

- this가 무엇이고 왜 필요한지 이해하기
- this가 결정되는 시점 파악하기
- 일반 함수와 화살표 함수의 this 차이 이해하기
- React에서 this를 다루는 방법 학습하기

## 📖 상세 설명

### 1. this란 무엇인가?

**this**는 현재 실행 컨텍스트에 바인딩된 객체를 가리키는 참조입니다.

#### 왜 this가 필요한가?

```javascript
const user = {
  name: "Kim",
  greet: function () {
    // this 없이 어떻게 name에 접근할까?
    console.log(`Hello, ${this.name}`);
  },
};
```

this 덕분에:

- 메서드가 자신이 속한 객체를 참조할 수 있음
- 재사용 가능한 함수를 만들 수 있음
- 동적인 컨텍스트 처리가 가능함

### 2. this 결정 시점

**중요:** this는 **함수가 정의될 때**가 아니라 **호출될 때** 결정됩니다!

```javascript
function identify() {
  return this.name;
}

const person1 = { name: "Kim" };
const person2 = { name: "Lee" };

// 같은 함수지만 호출 방식에 따라 this가 다름
```

### 3. this의 값이 결정되는 규칙

#### 1) 전역 컨텍스트

```javascript
console.log(this);
// 브라우저: window
// Node.js: global (또는 빈 객체)
```

#### 2) 함수 호출

```javascript
function normalFunc() {
  console.log(this);
}

normalFunc();
// 비엄격 모드: 전역 객체
// 엄격 모드: undefined
```

#### 3) 메서드 호출

```javascript
const obj = {
  method: function () {
    console.log(this);
  },
};

obj.method(); // this = obj
```

#### 4) 생성자 함수

```javascript
function Person(name) {
  this.name = name;
}

const person = new Person("Kim");
// this = 새로 생성된 객체
```

#### 5) 명시적 바인딩

```javascript
function greet() {
  console.log(this.name);
}

const user = { name: "Kim" };

greet.call(user); // this = user
```

### 4. 화살표 함수의 this

화살표 함수는 **자신만의 this를 가지지 않습니다**. 대신 상위 스코프의 this를 사용합니다 (Lexical this).

```javascript
const obj = {
  name: "Kim",
  regularFunc: function () {
    console.log(this.name); // 'Kim'
  },
  arrowFunc: () => {
    console.log(this.name); // undefined (전역 this)
  },
};

obj.regularFunc(); // 'Kim'
obj.arrowFunc(); // undefined
```

### 5. this를 잃어버리는 경우

```javascript
const person = {
  name: "Kim",
  greet: function () {
    console.log(this.name);
  },
};

person.greet(); // 'Kim' ✅

const greetFunc = person.greet;
greetFunc(); // undefined ❌ (this를 잃어버림)
```

**이유:** 함수를 변수에 할당하면 컨텍스트가 사라짐

### 6. 콜백 함수의 this

```javascript
const obj = {
  name: "Kim",
  delayedGreet: function () {
    setTimeout(function () {
      console.log(this.name); // undefined
    }, 1000);
  },
};
```

**해결 방법:**

1. 화살표 함수 사용
2. bind() 사용
3. 변수에 this 저장

### 7. 엄격 모드(Strict Mode)의 영향

```javascript
"use strict";

function strictFunc() {
  console.log(this); // undefined
}

strictFunc();
```

엄격 모드에서는 전역 객체 대신 undefined가 바인딩됩니다.

## 💡 React와의 연결

### 클래스 컴포넌트에서의 this

```javascript
class Component extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };

    // 메서드 바인딩 필요
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return <button onClick={this.handleClick}>Click</button>;
  }
}
```

### 함수 컴포넌트 (this 없음)

```javascript
function Component() {
  const [count, setCount] = useState(0);

  // this를 사용하지 않음!
  const handleClick = () => {
    setCount(count + 1);
  };

  return <button onClick={handleClick}>Click</button>;
}
```

**이것이 함수 컴포넌트를 선호하는 이유 중 하나!**

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] this가 호출 시점에 결정되는 이유를 설명할 수 있나요?
- [ ] 일반 함수와 화살표 함수의 this 차이를 이해했나요?
- [ ] this를 잃어버리는 경우와 해결 방법을 알고 있나요?
- [ ] React 클래스 컴포넌트에서 this 바인딩이 필요한 이유를 이해했나요?

## 📚 더 공부하기

- [MDN - this](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Operators/this)
- [You Don't Know JS - this & Object Prototypes](https://github.com/getify/You-Dont-Know-JS/tree/1st-ed/this%20%26%20object%20prototypes)
