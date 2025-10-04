import styled from "styled-components";

export const Button = styled.button`
  color: green;
  font-size: 1em;
  margin: 1em;
  padding: 15px;
  border: 2px colid red;
  border-radius: 5px;

  &:hover,
  &:focus {
    color: red;
    border: 2px solid red;
  }
`;

export const ButtonCancel = styled(Button)`
color: yellow;
border: 2px colid red;

&:hover {
    color: white;
    border-color:  white;
}

  
`;