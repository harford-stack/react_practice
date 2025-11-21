import { useContext } from "react";
import { PersonContext } from "./context/PersonContext";

function Contents3() {
    let name = useContext(PersonContext);
    return (
        <>
            <div>{"Context로 보낸 name11 : " + name}</div>
        </>
    )
}

function Contents1() {
    let name = useContext(PersonContext);
    let user = useContext(PersonContext);

    return (
        <>
            <div>{"Context로 보낸 name : " + name}</div>
            <div>{user.name}</div>
            <div>{user.age}</div>
            <div>{user.addr}</div>
        </>
    )
}

function Contents2(props) {
    return (
        <>
            <div>{"props로 보낸 name : " + props.name}</div>
        </>
    )
}

function Body(props) {
    return (
        <>
            <Contents1></Contents1>
            <Contents2 name={props.name}></Contents2>
        </>
    )
}

function Project(props) {
    return (
        <>
            <Body name={props.name}></Body>
        </>
    )
}

function UseContext1() {
    let name = "홍길동";
    let user = {
        name : "홍길동",
        age : 30,
        addr : "인천"
    }
    return (
        <>
            <PersonContext.Provider value={user}>
                <Project name={name}></Project>
                <Contents3></Contents3>
            </PersonContext.Provider>
            
        </>
    )
}

export default UseContext1;