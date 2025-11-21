import { useContext } from "react";
import { PersonContext } from "./context/PersonContext";
import { useState } from "react";



function Contents1() {
    let log = useContext(PersonContext);
    
    return (
        <>
            <div style={{border: "1px solid black", height : "100px", width : "300px", margin : "10px"}}>
                Contents1
                <div>
                    {/* 헤더의 로그인/로그아웃 버튼 클릭 시 */}
                    {/* 이곳의 내용으로 로그인됨 / 로그아웃됨 */}
                    {/* 2개의 문구가 왔다갔다 */}
                    {log.loginFlg ? "로그인 됨" : "로그아웃 됨"}
                </div>
            </div>
        </>
    )
}

function Contents2() {

    return (
        <>
            <div style={{border: "1px solid black", height : "100px", width : "300px", margin : "10px"}}>
                Contents2
            </div>
        </>
    )
}

function Body() {

    return (
        <>
            <div style={{border: "1px solid black", height : "400px", width : "400px", margin : "10px"}}>
                Body
                <Contents1></Contents1>
                <Contents2></Contents2>
            </div>
        </>
    )
}

function Header() {
    let log = useContext(PersonContext);

    return (
        <>
            <div style={{border: "1px solid black", height : "100px", width : "400px", margin : "10px"}}>
                Header
                <div>
                    <button onClick={() => {
                        log.setLoginFlg(!log.loginFlg);
                    }}>로그인/로그아웃</button>
                </div>
            </div>
        </>
    )
}

function Project() {

    return (
        <>
            <div style={{border: "1px solid black", height : "600px"}}>
                Project
                <Header></Header>
                <Body></Body>
            </div>
        </>
    )
}

function UseContext2() {
    let [loginFlg, setLoginFlg] = useState(true);

    let log = {
        loginFlg : loginFlg,
        setLoginFlg : setLoginFlg
    }

    return (
        <>
            <PersonContext.Provider value={log}>
                <Project></Project>
            </PersonContext.Provider>
        </>
    )
}

export default UseContext2;