import styled from "styled-components"

 const Mainbutton =styled.button`
background: #833AB4;
background: linear-gradient(90deg, rgba(131, 58, 180, 1) 0%, rgba(253, 29, 29, 1) 0%, rgba(252, 176, 69, 1) 100%);          

  border: none;              
  border-radius: 50px;        
  cursor: pointer;           
  font-size: 13px;
  transition: 0.3s;
  height:35px;
  width:90px;
  padding-bottom:4px;
font-weight:500;
color:white;



  &:hover {
    background: #cb4210; 
  }
`;
const WideButton = styled(Mainbutton)`
  width: 130px;   
  color:orange;
  background:white
 
`;
const Loginbutton = styled(Mainbutton)`
  width: 280px;   
  color:black;
  background-color:tomato;
  border-radius:20px;
 
`;
const Checkoutbutton = styled(Mainbutton)`
  width: 150px;   
  color:black;
  background-color:tomato;
  border-radius: 10px;
  height:40px;
  margin-left:150px;
  margin-top:20px


`;
const Checkoutbtn = styled(Mainbutton)`
  width:100px;   
  color:white;
background-color:tomato;
border-left:none;
height:43px;
margin-left:-10px;
/* padding-bottom:-10px; */
border-radius: 0px 10px 10px 0;
padding-top:6px;
margin-top:20px;



`;

export default Mainbutton;   // default
export { WideButton ,Loginbutton,Checkoutbutton,Checkoutbtn};   