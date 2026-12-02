# 측정방식
렌더의 시작점
performance.now()로 render phase의 시작에 시작점을 찍고
useEffect를 사용해 commit phase가 끝난 직후까지를 렌더 기준으로 삼음

# 회고
가장 기본적이었던 컴포넌트 분리, state 분리 등의 방법으로 렌더가 되는 범위를 줄였다. 
memo와 useCallback 조합도 사용해 봤는데 state를 뭉뚱그려놓은 상태에서는 성능이 state를 분리했을 때보다 좋진 않았다. 
그 말은 memo와 useCallback으로도 성능의 90% 정도를 커버칠 수 있다는 얘기고
가장 기본으로 배운 컴포넌트 분리와 state 분리 등 렌더 범위를 분리하는 정도로도 성능을 98% 가량 개선시킬 수 있다는 것을 느꼈다. 
