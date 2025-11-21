import UseStateEx1 from "./component/UseStateEx1";
import UseStateEx2 from "./component/UseStateEx2";
import UseEffectEx1 from "./component/UseEffectEx1";
import UseEffectEx2 from "./component/UseEffectEx2";
import UseRef from "./component/UseRef";
import ProductAdd from "./component/ProductAdd";
import UseContext1 from "./component/UseContext1";
import UseContext2 from "./component/UseContext2";

import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import ProductEdit from "./component/ProductEdit";
import MUIEx1 from "./muiComponent/MUIEx1";

// 리액트 실행 시
// cd client -> npm start
// 새 터미널 cd server -> nodemon server.js

function Main() {
    return (
        <>
            {/* <UseStateEx1></UseStateEx1> */}
            {/* <UseStateEx2></UseStateEx2> */}
            {/* <UseEffectEx1></UseEffectEx1> */}
            {/* <UseEffectEx2></UseEffectEx2> */}
            {/* <UseRef></UseRef> */}
            {/* <ProductAdd></ProductAdd> */}
            {/* <UseContext1></UseContext1> */}
            {/* <UseContext2></UseContext2> */}
            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/context1" element={<UseContext1 />}></Route>
                <Route path="/context2" element={<UseContext2 />}></Route>
                <Route path="/effect" element={<UseEffectEx2 />}></Route>

                <Route path="/product/list" element={<UseEffectEx2 />}></Route>
                <Route path="/product/add" element={<ProductAdd />}></Route>
                <Route path="/product/edit/:productId" element={<ProductEdit />}></Route>

                <Route path="/mui1" element={<MUIEx1 />}></Route>
            </Routes>
        </>
    )
}

export default Main;