import Header from "./component/Header";
import Footer from "./component/Footer";

function App() {
    return (
        <>
            <Header title="컴포넌트로 가져온 헤더"></Header>

            <Footer contents="푸터입니다" fnFooter={()=>{
                alert("첫번째 푸터");
            }}></Footer>
            <Footer contents="서브 푸터입니다" fnFooter={()=>{
                alert("두번째 푸터");
            }}></Footer>
        </>
    )
}

export default App;