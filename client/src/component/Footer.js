function Footer(props) {
    return (
        <>
            <div>
                <a href="/" onClick={(e)=>{
                    e.preventDefault();
                    props.fnFooter();
                }}>
                  {props.contents}  
                </a>
            </div>
        </>
    )
}

export default Footer;