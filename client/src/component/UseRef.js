import { useRef, useState } from "react";

function UseRef() {
    let varNum = 1;
    let [stateNum, setStateNum] = useState(1);
    let refNum = useRef(1); // useRef함수는 map을 리턴함
    // varNum과 같은 일반 변수와 달리 refNum은 렌더링 되더라도 값이 초기화되지 않고 유지함
    console.log("refNum => ", refNum);

    return (
        <>
            <div>varNum : {varNum}</div>
            <div>stateNum : {stateNum}</div>
            <div>refNum : {refNum.current}</div>
            <hr></hr>
            <div>
                <button onClick={() => {
                    varNum += 1;
                    console.log(varNum);
                }}>varNum 증가</button>
                <button onClick={() => {
                    setStateNum(stateNum + 1);
                    // setStateNum(prev => prev + 1);
                }}>stateNum 증가</button>
                <button onClick={() => refNum.current++}>refNum 증가</button>
            </div>
        </>
    )
}

export default UseRef;