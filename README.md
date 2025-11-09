# 🚀 JavaScript Deep Dive

> React는 잘 알지만, JavaScript가 **근본적으로 어떻게 동작하는지** 깊이 이해하고 싶은 주니어 개발자를 위한 학습 리포지토리입니다.

## 📌 왜 이 리포지토리를 만들었나요?

React의 문법을 익히는 것은 시작일 뿐입니다. 진짜 실력은 **JavaScript의 내부 동작 원리**를 이해할 때 시작됩니다.

- ❓ "왜 `const`로 선언한 객체의 속성은 변경할 수 있을까?"
- ❓ "호이스팅이 정확히 무엇이고, 어떻게 동작할까?"
- ❓ "클로저가 왜 중요하고, 실무에서 어떻게 활용될까?"
- ❓ "이벤트 루프는 정확히 어떻게 비동기를 처리할까?"
- ❓ "`this`는 왜 이렇게 헷갈릴까?"

이런 질문들에 **명확하게 답할 수 있을 때**, 여러분은 더 나은 개발자가 됩니다.

## 🎯 학습 목표

1. **JavaScript 엔진의 동작 원리** 이해하기
2. **실행 컨텍스트와 스코프 체인** 완벽하게 파악하기
3. **비동기 처리 메커니즘** (이벤트 루프, 태스크 큐) 마스터하기
4. **프로토타입과 클래스**의 본질 이해하기
5. **함수형 프로그래밍** 개념 익히기

## 📚 학습 커리큘럼

각 주제는 **폴더(제목) + README.md(이론) + 예제코드(js)** 로 구성됩니다.

- [ ] **01. 런타임 메인스레드** - JavaScript 런타임 환경의 기본 개념
- [ ] **02. 경쟁 조건과 데드락** - 동시성 문제의 이해
- [ ] **03. 콜스택의 개념** - 함수 호출과 실행 순서
- [ ] **04. 원시타입과 변경 불가능(immutable)** - 데이터 타입의 본질
- [ ] **05. 실행 컨텍스트** - JavaScript 코드 실행의 핵심
- [ ] **06. this란** - this의 정체와 동작 원리
- [ ] **07. this의 5가지 바인딩 규칙** - call, apply, bind 완벽 정복
- [ ] **08. 화살표 함수와 일반 함수** - 함수의 차이점 이해
- [ ] **09. 변수 객체** - 변수가 저장되는 곳
- [ ] **10. 호이스팅** - 선언의 끌어올림
- [ ] **11. 스코프 체인** - 변수 탐색 메커니즘
- [ ] **12. 렉시컬 스코프** - 스코프의 결정 시점

## 📖 학습 방법

각 주제별로 다음과 같이 학습합니다:

1. **개념 정리**: 핵심 개념을 마크다운으로 정리
2. **코드 예제**: 동작 원리를 보여주는 예제 작성
3. **실습 문제**: 직접 풀어보는 연습 문제
4. **실무 적용**: React에서 어떻게 활용되는지 연결

## 🗂️ 폴더 구조

```
js-deep-dive/
├── README.md
├── 01-runtime-main-thread/         # 런타임 메인스레드
│   ├── README.md                   # 이론 설명
│   └── example.js                  # 실습 코드
├── 02-race-condition-deadlock/     # 경쟁 조건과 데드락
│   ├── README.md
│   └── example.js
├── 03-call-stack/                  # 콜스택의 개념
│   ├── README.md
│   └── example.js
├── 04-primitive-immutable/         # 원시타입과 불변성
│   ├── README.md
│   └── example.js
├── 05-execution-context/           # 실행 컨텍스트
│   ├── README.md
│   └── example.js
├── 06-this/                        # this란
│   ├── README.md
│   └── example.js
├── 07-this-binding/                # this 바인딩 규칙
│   ├── README.md
│   └── example.js
├── 08-arrow-function/              # 화살표 함수
│   ├── README.md
│   └── example.js
├── 09-variable-object/             # 변수 객체
│   ├── README.md
│   └── example.js
├── 10-hoisting/                    # 호이스팅
│   ├── README.md
│   └── example.js
├── 11-scope-chain/                 # 스코프 체인
│   ├── README.md
│   └── example.js
└── 12-lexical-scope/               # 렉시컬 스코프
    ├── README.md
    └── example.js
```

## 🔥 시작하기

주니어 개발자라면 **순서대로** 학습하는 것을 추천합니다:

1. `01-fundamentals`부터 시작
2. 각 개념을 코드로 직접 실행해보기
3. 연습 문제 풀어보기
4. React 코드에서 해당 개념 찾아보기

## 💡 학습 팁

- **코드를 직접 타이핑**하세요. 복사/붙여넣기는 학습에 도움이 되지 않습니다.
- **console.log**를 적극 활용해서 값의 변화를 관찰하세요.
- **브라우저 개발자 도구**와 **Node.js**에서 모두 실행해보세요.
- 이해되지 않는 부분은 **여러 번 반복**하세요.
- **MDN 문서**를 함께 참고하세요.

## 📝 참고 자료

- [MDN Web Docs](https://developer.mozilla.org/ko/)
- [JavaScript.info](https://ko.javascript.info/)
- [모던 JavaScript 튜토리얼](https://ko.javascript.info/)
- [You Don't Know JS (책 시리즈)](https://github.com/getify/You-Dont-Know-JS)

## 🎓 이 과정을 마치면...

- React의 훅(Hook)이 왜 그렇게 동작하는지 이해하게 됩니다
- 클로저를 활용한 코드 패턴을 자유자 사용할 수 있게 됩니다
- 비동기 처리를 자신감 있게 다룰 수 있게 됩니다
- 성능 최적화와 메모리 관리를 고려한 코드를 작성할 수 있게 됩니다
- 기술 면접에서 자신감을 가질 수 있게 됩니다

## 🚀 Let's Deep Dive!

JavaScript는 생각보다 깊고 아름다운 언어입니다.
표면적인 문법을 넘어서, 그 내부 동작 원리를 이해하는 여정을 시작해봅시다!

---

**Happy Coding! 🎉**
