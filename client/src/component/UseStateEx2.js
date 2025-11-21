import { useState } from "react";

function UseStateEx2() {
    let [toggle, setToggle] = useState(true);

    return (
        <>
            {/* 태그 내 스타일 주기 가능, 다만 fontWeight 처럼 카멜 표기법 사용 필수 */}
            {/* 중괄호 2개 겹쳐서 {{}} 사용해야한다는 것도 잘 알아두기 */}
            <div style={{color : toggle ? "blue" : "red", fontWeight : "bold"}}>React 재밌음..?</div>
            <div>
                <button onClick={() => {
                    setToggle(!toggle);
                }}>blue / red</button>
            </div>
        </>
    )
}

export default UseStateEx2;