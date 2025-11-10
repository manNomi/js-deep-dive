# 07. this의 5가지 바인딩 규칙 (call, apply, bind)

## 📌 핵심 개념

this는 **5가지 바인딩 규칙**에 따라 결정됩니다. 이 규칙들의 우선순위를 이해하면 어떤 상황에서도 this의 값을 예측할 수 있습니다.

## 🎯 학습 목표

- this 바인딩의 5가지 규칙 완벽하게 이해하기
- call, apply, bind의 차이점과 사용법 익히기
- 바인딩 규칙의 우선순위 파악하기
- 실무에서 활용하는 패턴 학습하기

## 📖 상세 설명

### this 바인딩 5가지 규칙 (우선순위 순)

1. **new 바인딩** (최우선)
2. **명시적 바인딩** (call, apply, bind)
3. **암시적 바인딩** (메서드 호출)
4. **기본 바인딩** (일반 함수 호출)
5. **화살표 함수** (렉시컬 바인딩)

---

### 1. 기본 바인딩 (Default Binding)

**가장 기본적인 규칙**

```javascript
function showThis() {
  console.log(this);
}

showThis();
// 비엄격 모드: 전역 객체 (window/global)
// 엄격 모드: undefined
```

**적용 시점:** 다른 규칙이 적용되지 않을 때

---

### 2. 암시적 바인딩 (Implicit Binding)

**객체의 메서드로 호출될 때**

```javascript
const obj = {
  name: "Kim",
  greet: function () {
    console.log(this.name);
  },
};

obj.greet(); // this = obj
```

**주의:** 메서드를 변수에 할당하면 바인딩이 풀림

```javascript
const greet = obj.greet;
greet(); // this를 잃어버림
```

---

### 3. 명시적 바인딩 (Explicit Binding)

**call, apply, bind를 사용하여 this를 명시적으로 지정**

#### call()

**즉시 실행, 인자를 개별적으로 전달**

```javascript
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: "Kim" };

greet.call(person, "Hello", "!");
// this = person
// "Hello, Kim!"
```

**문법:**

```javascript
func.call(thisArg, arg1, arg2, ...)
```

#### apply()

**즉시 실행, 인자를 배열로 전달**

```javascript
greet.apply(person, ["Hello", "!"]);
// this = person
// "Hello, Kim!"
```

**문법:**

```javascript
func.apply(thisArg, [arg1, arg2, ...])
```

#### bind()

**새로운 함수 반환 (실행하지 않음)**

```javascript
const greetKim = greet.bind(person);

greetKim("Hi", "~"); // "Hi, Kim~"
greetKim("Hey", "."); // "Hey, Kim."
```

**문법:**

```javascript
const boundFunc = func.bind(thisArg, arg1, arg2, ...)
```

**특징:**

- 부분 적용(Partial Application) 가능
- 한 번 바인딩되면 변경 불가

---

### 4. new 바인딩 (new Binding)

**생성자 함수로 호출될 때**

```javascript
function Person(name) {
  this.name = name;
}

const person = new Person("Kim");
// this = 새로 생성된 객체
```

**new의 동작:**

1. 빈 객체 생성
2. this를 새 객체에 바인딩
3. 프로토타입 연결
4. 객체 반환

---

### 5. 화살표 함수 (Lexical Binding)

**상위 스코프의 this를 사용**

```javascript
const obj = {
  name: "Kim",
  regularFunc: function () {
    setTimeout(function () {
      console.log(this.name); // undefined
    }, 100);
  },
  arrowFunc: function () {
    setTimeout(() => {
      console.log(this.name); // 'Kim'
    }, 100);
  },
};
```

**특징:**

- this를 바인딩하지 않음
- call, apply, bind로 변경 불가
- 생성자 함수로 사용 불가

---

### 우선순위 정리

```
1. new > 2. 명시적 > 3. 암시적 > 4. 기본
(화살표 함수는 별도 규칙)
```

#### 예시

```javascript
function test() {
  console.log(this.name);
}

const obj1 = { name: "Object 1" };
const obj2 = { name: "Object 2" };

// 명시적 > 암시적
obj1.test = test;
obj1.test.call(obj2); // 'Object 2'

// new > 명시적
const boundTest = test.bind(obj1);
const instance = new boundTest(); // this = 새 객체
```

## 💡 실무 활용

### 1. 배열 메서드 활용

```javascript
const numbers = [1, 2, 3];

// apply로 Math.max 사용
const max = Math.max.apply(null, numbers);

// 전개 연산자로 대체 가능 (최신 방식)
const max2 = Math.max(...numbers);
```

### 2. 메서드 빌리기

```javascript
// 유사 배열 객체에 배열 메서드 적용
const arrayLike = { 0: "a", 1: "b", length: 2 };

const array = Array.prototype.slice.call(arrayLike);
console.log(array); // ['a', 'b']
```

### 3. 부분 적용 함수

```javascript
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);
console.log(double(5)); // 10
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] call, apply, bind의 차이를 설명할 수 있나요?
- [ ] this 바인딩의 우선순위를 알고 있나요?
- [ ] 화살표 함수가 this를 바인딩하지 않는 이유를 이해했나요?
- [ ] 메서드 빌리기 패턴을 활용할 수 있나요?

## 📚 더 공부하기

- [MDN - Function.prototype.call()](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Function/call)
- [MDN - Function.prototype.apply()](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Function/apply)
- [MDN - Function.prototype.bind()](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)
