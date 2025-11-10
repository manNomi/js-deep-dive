# 04. 원시타입과 변경 불가능(immutable)

## 📌 핵심 개념

JavaScript의 **원시 타입(Primitive Type)**은 **불변(immutable)**합니다. 즉, 한 번 생성된 원시값은 변경할 수 없으며, 변수에 새로운 값을 할당하면 새로운 메모리 공간에 저장됩니다.

## 🎯 학습 목표

- 원시 타입과 참조 타입의 차이 이해하기
- 불변성(immutability)의 의미 파악하기
- 값의 복사와 참조의 복사 구분하기
- React에서 불변성이 중요한 이유 이해하기

## 📖 상세 설명

### 1. JavaScript의 7가지 원시 타입

```javascript
1. number      // 숫자
2. string      // 문자열
3. boolean     // 불리언
4. undefined   // 정의되지 않음
5. null        // 널
6. symbol      // 심볼 (ES6)
7. bigint      // 큰 정수 (ES2020)
```

**원시 타입이 아닌 것**: Object (객체, 배열, 함수 등)

### 2. 불변성(Immutability)이란?

원시값은 **변경할 수 없습니다**. 변수의 값이 바뀌는 것처럼 보여도, 실제로는 새로운 값이 생성되는 것입니다.

```javascript
let str = "hello";
str[0] = "H"; // 변경 시도
console.log(str); // 'hello' (변경되지 않음!)

str = "Hello"; // ✅ 새로운 값을 할당 (새로운 메모리)
```

### 3. 원시값의 복사 - 값의 복사

원시값을 변수에 할당하면 **값 자체가 복사**됩니다.

```javascript
let a = 10;
let b = a; // a의 값(10)을 복사

b = 20; // b만 변경됨

console.log(a); // 10 (영향 없음)
console.log(b); // 20
```

**메모리 구조:**

```
a: [메모리 주소 1] → 10
b: [메모리 주소 2] → 20 (완전히 독립적)
```

### 4. 참조 타입 - 참조의 복사

객체는 **참조(reference)**가 복사됩니다.

```javascript
let obj1 = { name: "Kim" };
let obj2 = obj1; // 참조를 복사

obj2.name = "Lee"; // obj2를 수정

console.log(obj1.name); // 'Lee' (같이 변경됨!)
console.log(obj2.name); // 'Lee'
```

**메모리 구조:**

```
obj1: [참조] ─┐
             ├─→ { name: 'Lee' } (같은 객체를 가리킴)
obj2: [참조] ─┘
```

### 5. 원시값의 비교

원시값은 **값 자체**를 비교합니다.

```javascript
let a = 10;
let b = 10;

console.log(a === b); // true (값이 같음)

let str1 = "hello";
let str2 = "hello";

console.log(str1 === str2); // true
```

### 6. 객체의 비교

객체는 **참조**를 비교합니다.

```javascript
let obj1 = { name: "Kim" };
let obj2 = { name: "Kim" };

console.log(obj1 === obj2); // false (다른 객체)

let obj3 = obj1;
console.log(obj1 === obj3); // true (같은 객체를 참조)
```

### 7. 문자열의 특수성

문자열은 원시값이지만, 배열처럼 접근할 수 있습니다 (유사 배열 객체).

```javascript
let str = "hello";

// 인덱스로 접근 가능
console.log(str[0]); // 'h'
console.log(str.length); // 5

// 하지만 변경은 불가능
str[0] = "H"; // ❌ 변경 안됨
console.log(str); // 'hello'

// 새로운 문자열 생성
let newStr = "H" + str.slice(1); // ✅ 'Hello'
```

### 8. 불변성의 장점

✅ **예측 가능성**: 값이 의도치 않게 변경되지 않음
✅ **디버깅 용이**: 값의 변화를 추적하기 쉬움
✅ **성능 최적화**: 값 비교가 빠름 (React의 변경 감지)
✅ **함수형 프로그래밍**: 순수 함수 작성에 유리

## 💡 React와의 연결

React에서 불변성이 중요한 이유:

### 1. 상태 업데이트

```javascript
// ❌ 나쁜 예: 객체를 직접 수정
const [user, setUser] = useState({ name: "Kim", age: 20 });

user.age = 21; // 직접 수정
setUser(user); // React가 변경을 감지하지 못함!

// ✅ 좋은 예: 새로운 객체 생성
setUser({ ...user, age: 21 }); // 새 객체로 교체
```

### 2. 배열 업데이트

```javascript
const [items, setItems] = useState([1, 2, 3]);

// ❌ 나쁜 예
items.push(4); // 원본 수정
setItems(items); // 감지 안됨

// ✅ 좋은 예
setItems([...items, 4]); // 새 배열 생성
```

### 3. 최적화

```javascript
// React.memo는 props를 얕은 비교(shallow comparison)로 확인
const MemoizedComponent = React.memo(({ user }) => {
  return <div>{user.name}</div>;
});

// 불변성을 지키면 최적화가 제대로 동작함
```

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 7가지 원시 타입을 모두 나열할 수 있나요?
- [ ] 원시값이 불변인 이유를 설명할 수 있나요?
- [ ] 값의 복사와 참조의 복사를 구분할 수 있나요?
- [ ] 왜 `const`로 선언한 객체의 속성을 변경할 수 있는지 이해했나요?
- [ ] React에서 불변성을 지켜야 하는 이유를 알고 있나요?

## 📚 더 공부하기

- [MDN - Primitive](https://developer.mozilla.org/ko/docs/Glossary/Primitive)
- [MDN - Immutability](https://developer.mozilla.org/en-US/docs/Glossary/Immutable)
- [Immer.js](https://immerjs.github.io/immer/) - 불변성을 쉽게 관리하는 라이브러리
