import { Button , ButtonCancel} from "./Button.styled";

export const ButtonEl = ({type}) => {
    return (
        <div>
            <Button type={type}>Buter</Button>
            <Button as='button' href='#'>Link</Button>
            <ButtonCancel>Cancel</ButtonCancel>
        </div>
    )
}