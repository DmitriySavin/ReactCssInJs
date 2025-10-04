import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    body{
        margin: 0;
        padding: 0;
        font-family: 'Courier New', Courier, monospace;
        
    }
    ul{
         margin: 0;
        padding: 0;
        list-style: none;
    
    }
    img{
        display: block;
        width: 100%;
        height: 100%;
    }
    a{
        text-decoration: none;
    }
`