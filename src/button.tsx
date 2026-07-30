type Props = { 
    buttonText:string 
    buttonColor:string
}

export function ButtonText({buttonText,buttonColor}:Props){
    return( 
        <> 
        <button className={`${buttonColor}`}>{buttonText}</button>
        </>
    )
}