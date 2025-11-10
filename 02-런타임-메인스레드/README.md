# 01. 런타임 메인스레드

## 📌 핵심 개념

JavaScript는 **싱글 스레드(Single Thread)** 언어입니다. 이는 한 번에 하나의 작업만 처리할 수 있다는 의미입니다.

## 🎯 학습 목표

- JavaScript 런타임 환경의 구조 이해하기
- 메인 스레드의 역할과 동작 방식 파악하기
- 싱글 스레드의 장단점 이해하기

## 📖 상세 설명

### 1. JavaScript 런타임이란?

런타임(Runtime)은 JavaScript 코드가 실행되는 환경을 의미합니다. 주요 구성 요소는:

- **JavaScript 엔진** (V8, SpiderMonkey 등)

  - 메모리 힙 (Memory Heap): 변수, 객체 저장
  - 콜 스택 (Call Stack): 함수 실행 관리

- **Web APIs** (브라우저 환경)

  - DOM API
  - setTimeout, setInterval
  - fetch, XMLHttpRequest
  - 등등...

- **콜백 큐** (Callback Queue / Task Queue)
- **이벤트 루프** (Event Loop)

### 2. 메인 스레드의 역할

메인 스레드는 다음 작업들을 순차적으로 처리합니다:

1. **코드 실행**: JavaScript 코드를 한 줄씩 실행
2. **렌더링**: 화면 업데이트 (브라우저 환경)
3. **이벤트 처리**: 사용자 인터랙션 처리
4. **가비지 컬렉션**: 메모리 관리

### 3. 싱글 스레드의 장점

✅ **간단한 프로그래밍 모델**

- 동시성 문제(race condition)를 고려할 필요가 적음
- 코드 실행 순서가 예측 가능

✅ **메모리 효율성**

- 멀티 스레드보다 적은 메모리 사용

### 4. 싱글 스레드의 단점

❌ **블로킹 문제**

- 무거운 작업이 있으면 전체 애플리케이션이 멈춤
- 예: 복잡한 연산, 대용량 데이터 처리

❌ **CPU 활용도**

- 멀티 코어 CPU를 완전히 활용하지 못함

### 5. 해결 방법

JavaScript는 싱글 스레드이지만, **비동기 처리**를 통해 블로킹 문제를 해결합니다:

- **비동기 API 활용**: setTimeout, fetch, Promise 등
- **Web Workers**: 별도 스레드에서 작업 실행 (브라우저)
- **Worker Threads**: Node.js 환경에서의 멀티 스레딩

## 💡 React와의 연결

React는 싱글 스레드 환경에서 동작하므로:

- **렌더링 최적화**가 중요합니다 (useMemo, useCallback)
- **무거운 연산**은 별도 처리가 필요합니다 (Web Worker, 청크 분할)
- **비동기 상태 관리**를 이해해야 합니다 (useEffect, 데이터 페칭)

## 🔍 예제 코드

`example.js` 파일을 확인하여 실제 동작을 확인해보세요!

## ✅ 체크리스트

- [ ] JavaScript가 싱글 스레드인 이유를 설명할 수 있나요?
- [ ] 메인 스레드가 하는 일을 나열할 수 있나요?
- [ ] 싱글 스레드의 장단점을 이해했나요?
- [ ] 블로킹 문제를 어떻게 해결하는지 알고 있나요?

## 📚 더 공부하기

- [MDN - Concurrency model and Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [Jake Archibald - In The Loop (영상)](https://www.youtube.com/watch?v=cCOL7MC4Pl0)
