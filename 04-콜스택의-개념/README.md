# 03. 콜스택의 개념

## 📌 핵심 개념

**콜스택(Call Stack)**은 JavaScript 엔진이 함수 호출을 추적하는 자료구조입니다. LIFO(Last In, First Out) 방식으로 동작하며, 현재 실행 중인 코드의 위치를 기록합니다.

## 🎯 학습 목표

- 콜스택의 동작 원리 이해하기
- 스택 프레임(Stack Frame)의 구조 파악하기
- 스택 오버플로우(Stack Overflow)의 원인 이해하기
- 비동기 코드와 콜스택의 관계 이해하기

## 📖 상세 설명

### 1. 콜스택이란?

콜스택은 **함수 호출을 기록하는 메커니즘**입니다.

#### 동작 방식

```
1. 함수가 호출되면 → 스택에 PUSH
2. 함수가 완료되면 → 스택에서 POP
3. 항상 스택의 맨 위(top) 함수만 실행
```

#### 비유

- 접시를 쌓아놓은 것과 같음
- 가장 위에 있는 접시만 꺼낼 수 있음 (LIFO)
- 맨 아래 접시를 꺼내려면 위의 접시를 모두 제거해야 함

### 2. 스택 프레임 (Stack Frame)

함수가 호출될 때 스택에 저장되는 정보:

- **함수 이름**
- **매개변수(arguments)**
- **지역 변수**
- **반환 주소** (함수 실행 후 돌아갈 위치)

### 3. 실행 흐름

```javascript
function first() {
  second();
  console.log("first");
}

function second() {
  third();
  console.log("second");
}

function third() {
  console.log("third");
}

first();
```

**콜스택 변화:**

```
1. [first] ← first() 호출
2. [first, second] ← second() 호출
3. [first, second, third] ← third() 호출
4. [first, second] ← third() 완료, POP
5. [first] ← second() 완료, POP
6. [] ← first() 완료, POP
```

**출력 순서:** third → second → first

### 4. 스택 오버플로우 (Stack Overflow)

콜스택의 크기는 제한되어 있습니다 (브라우저마다 다름, 약 10,000~50,000 프레임).

#### 발생 원인

- **무한 재귀** (종료 조건 없는 재귀 함수)
- 너무 깊은 함수 호출

```javascript
function overflow() {
  overflow(); // 종료 조건이 없어서 무한 호출
}

overflow(); // ❌ RangeError: Maximum call stack size exceeded
```

### 5. 비동기와 콜스택

비동기 함수는 **콜스택을 차단하지 않습니다**!

```javascript
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

console.log("3");

// 출력: 1 → 3 → 2
```

**이유:**

1. `setTimeout`은 Web API로 전달됨 (콜스택에서 제거)
2. 동기 코드가 모두 실행됨 (콜스택 비움)
3. 이벤트 루프가 콜백을 콜스택으로 이동
4. 콜백 실행

### 6. 스택 트레이스 (Stack Trace)

에러가 발생하면 **스택 트레이스**를 통해 호출 경로를 확인할 수 있습니다.

```javascript
function a() {
  b();
}

function b() {
  c();
}

function c() {
  throw new Error("에러 발생!");
}

a();
```

**스택 트레이스:**

```
Error: 에러 발생!
    at c (example.js:10)
    at b (example.js:6)
    at a (example.js:2)
```

역순으로 읽으면 함수 호출 순서를 알 수 있습니다!

## 💡 React와의 연결

React의 함수 컴포넌트도 콜스택을 사용합니다:

```javascript
function App() {
  return <UserList />; // UserList 호출 → 콜스택에 추가
}

function UserList() {
  return users.map((user) => <UserCard user={user} />); // UserCard 호출
}

function UserCard({ user }) {
  return <div>{user.name}</div>;
}
```

**주의:**

- 너무 깊은 컴포넌트 트리 → 성능 저하
- 무한 렌더링 루프 → 스택 오버플로우

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] 콜스택이 LIFO 방식으로 동작하는 이유를 설명할 수 있나요?
- [ ] 스택 프레임에 어떤 정보가 저장되는지 알고 있나요?
- [ ] 스택 오버플로우가 발생하는 원인을 설명할 수 있나요?
- [ ] 비동기 코드가 콜스택을 차단하지 않는 이유를 이해했나요?
- [ ] 스택 트레이스를 읽고 디버깅할 수 있나요?

## 📚 더 공부하기

- [MDN - Call Stack](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack)
- [JavaScript Visualizer](https://www.jsv9000.app/) - 콜스택 시각화 도구
- [Loupe](http://latentflip.com/loupe/) - 이벤트 루프 시각화
