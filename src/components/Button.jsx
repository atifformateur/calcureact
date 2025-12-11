//import


//function
function Button({nomDeMaClass, valueDuBtn, nomDeLaFunction}) {

    return(
        <button onClick={()=>{nomDeLaFunction(valueDuBtn)}}  className={nomDeMaClass}>{valueDuBtn}</button>
    )
}

//lexport
export default Button

