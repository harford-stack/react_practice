import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function MUIEx1() {
    return (
        <>
            <Button variant="text" color='warning'>Text</Button>
            <Button variant="contained" color='warning'>Contained</Button>
            <Button variant="outlined">Outlined</Button>
            {/* 이미지 리스트도 유용할 것 같음, 꼼꼼히 둘러보기 
            구글 -> mui 검색 -> 사이트 입장 -> docs -> material ui -> 원하는 스타일 선택 -> 스크롤 쭉 내려서 API(상세보기)
            혹시 불러왔는데 오류가 뜬다면 새로 npm install 해줄 필요가 있다 */}
            
        </>
    )
}

export default MUIEx1;