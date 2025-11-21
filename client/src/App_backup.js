// 컴포넌트는 첫글자가 무조건 대문자
// react 실행 시 cd client 로 이동하고 npm start

function Header(props) {
  console.log("Header ==>", props);
  return (
    <>
      <a href="/" onClick={(e)=>{
        e.preventDefault();
        if(props.fnHeader != null){
          props.fnHeader();
        }
      }}>
        <h1>{props.title}</h1>
      </a>
    </>
  )
}

function List(props) {
  console.log(props.list);
  let list = [];
  for(let i=0; i<props.list.length; i++) {
    list.push(
      <>
        {props.fnSubject != null ?
          <li key={props.list[i].subNo}>
            <a href="/" onClick={(e)=>{
                e.preventDefault();
                if(props.fnSubject != null) {
                  props.fnSubject(props.list[i].subName);
                }
            }}>
              {props.list[i].subName}
            </a>
          </li>
          :
          <li key={props.list[i].subNo}>
              {props.list[i].subName}
          </li>
        }
      </>
    );
  }
  return (
    <>
      <div>
        <ul>
            {list}
        </ul>
      </div>
    </>
  )
}

function Footer() {
  return (
    <>
      <h3>푸터</h3>
    </>
  )
}


function App() {

  let test = <div>변수 안에 넣은 html 태그</div>;

  let subjectList = [
    {subNo : 1, subName : "자바", bookName : "참좋은자바"},
    {subNo : 2, subName : "오라클", bookName : "참좋은오라클"},
    {subNo : 3, subName : "html", bookName : "참좋은html"},
    {subNo : 4, subName : "react", bookName : "참좋은react"}
  ];

  let subjectList2 = [
    {subNo : 1, subName : "zz", bookName : "참좋은자바"},
    {subNo : 2, subName : "hh", bookName : "참좋은오라클"},
    {subNo : 3, subName : "qq", bookName : "참좋은html"},
    {subNo : 4, subName : "tt", bookName : "참좋은react"}
  ];

  // let list = [];
  // for(let i=0; i<subjectList.length; i++) {
  //   list.push(<li>{subjectList[i].subName}</li>);
  // }


  return (
    // 최상위 부모 태그는 무조건 하나여야 함 (body라고 생각하면 됨)
    <div>
      <Header title="첫번째 헤더" fnHeader={()=>{
        alert("안녕");
      }}></Header>
      <Header title="서브 헤더"></Header>
      <List list={subjectList} fnSubject={(subName)=>{
        alert(subName);
      }}></List>
      <List list={subjectList2}></List>
      <Footer></Footer>
      {test}
    </div>
  )
}

export default App;
