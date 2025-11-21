import { useEffect, useState } from "react";

function UseEffectEx1() {

    let [value, setValue] = useState(1);
    let [num, setNum] = useState(1);

    // useEffect 호출 방법은 3가지

    // 1. DependencyList 가 없는 경우
    //    -> 렌더링 될 때마다 호출 (useState함수 통해 값이 계속 변할때도 렌더링이 되는거임)
    // useEffect(() => {
    //     console.log("useEffect 호출");
    // })

    // 2. DependencyList 가 빈 값일 경우
    //    -> 최초 로드되는 한번만 실행
    // useEffect(() => {
    //     console.log("useEffect 호출");
    // }, [])

    // 3. DependencyList 에 값이 있는 경우(2개 이상 넣는게 가능 - 리스트니까)
    //    -> 리스트 안에 있는 값이 변경되어 렌더링 될 때에 호출
    useEffect(() => {
        console.log("useEffect 호출");
    }, [value])
    // 리스트 안에 value만 있으므로 value 값이 변경될 때 렌더링 되며,
    // num은 없으므로 num 값이 변경된다고해서 렌더링이 되지 않음

    return (
        <>
            <div>value : {value}</div>
            <div>num : {num}</div>
            <button onClick={() => {
                setValue(value + 1);
            }}>value 증가</button>

            <button onClick={() => {
                setNum(num + 1);
            }}>num 증가</button>
        </>
    )
}

export default UseEffectEx1;