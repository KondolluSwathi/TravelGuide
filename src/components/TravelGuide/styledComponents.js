import Styled from 'styled-components'

export const MainContainer = Styled.div`
background-color:#eef4f7;
min-height:100vh;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
padding:50px;
`
export const MainHeading = Styled.h1`
font-family:"Roboto";
font-size:26px;
font-weight:bold;
color:#334155;
text-align:center;
border-bottom: 2px solid #52bbf0;
width:200px;
text-align:center;
self-align:center;
margin-top:20px;
`
export const PackagesList = Styled.ul`
display:flex;
flex-wrap:wrap;
`
export const ListItem = Styled.li`
list-style-type:none;
width:400px;
background-color:#ffffff;
margin:10px;
`
export const Image = Styled.img`
height:150px;
width:400px;
`
export const Heading = Styled.h1`
font-family:"Roboto";
font-size:22px;
font-weight:600;
padding:10px;
color:#475569;
`
export const Description = Styled.p`
font-family:"Roboto";
font-size:18px;
font-weight:500;
color:#64748b;
padding:10px;
`
export const LoaderContainer = Styled.div`
display:flex;
align-items:center;
`
