import { ButtonText } from "./button"

type Props = { 
 cardText:string 
 descriptionText:string 
 buttonColor:string 
 buttonText:string
}

export function Card({cardText,descriptionText,buttonColor,buttonText}:Props){ 
    return(
        <> 
        <h1>{cardText}</h1>
        <p>{descriptionText}</p>
       <ButtonText buttonColor={buttonColor} buttonText={buttonText} />
        </>
    )
}