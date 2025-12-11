import Display from "./Display";
import Button from "./Button";
import { use, useState } from "react";

function Calculator() {
    //state pour stocker la valeur actuel
    const [display, setDisplay] = useState('0');
    //state pour stocker la valeur précedente
    const [lastValue, setLastValue] = useState(null);
    //state pour stocker l'opérateur 
    const [operator, setOperator] = useState(null);
    //state pour remplacement ou pas de la donnée a afficher
    const [replaceValue, setReplaceValue] = useState(false);

    //logique au click sur un chiffre
    const handleNumber = (value)=>{  
        //si display = 0 on le remplace sinon on concatène 
        setDisplay(display === '0' ? String(value) : display+value)
    }
    //fonction de calcul (deux nombre)
    const handleCalcul = ()=>{
        alert('calcul')
    }
    //fonction pour gerer les opérateur
    const handleOperation = (operator) => {
        //recuperer le nombre au format string pour le mettre au bon format
        setLastValue(parseFloat(display));

        //condition si pas de valeur
        if(lastValue === null){
            alert('atif ta pas gerer cette condition');
        }

        console.log(inputValue)
    }
    //fonction au click sur le egal
    const handleEgal = () => {
        alert('egal')
    }
    //fonction qui gere le nettoyage
    const handleClean = () => {
        //remettre les param a zero pour un prochain calcul
        setDisplay('0');
        setLastValue(null);
        setOperator(null);
        setReplaceValue(false);
    }

    return(
        <>
            <div>
                <Display value={display}/>
            </div>
            <div>
                <Button valueDuBtn={"0"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"1"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"2"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"3"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"4"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"5"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"6"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"7"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"8"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"9"} nomDeMaClass={"numberColor"} nomDeLaFunction={handleNumber}/>
                <Button valueDuBtn={"-"} nomDeMaClass={"operatorColor"} nomDeLaFunction={handleOperation}/>
                <Button valueDuBtn={"+"} nomDeMaClass={"operatorColor"} nomDeLaFunction={handleOperation}/>
                <Button valueDuBtn={"/"} nomDeMaClass={"operatorColor"} nomDeLaFunction={handleOperation}/>
                <Button valueDuBtn={"*"} nomDeMaClass={"operatorColor"} nomDeLaFunction={handleOperation}/>
                <Button valueDuBtn={"="} nomDeMaClass={"operatorColor"} nomDeLaFunction={handleEgal}/>
                <Button valueDuBtn={"C"} nomDeMaClass={"cleanColor"} nomDeLaFunction={handleClean}/>
            </div>
        </>
    )
}

export default Calculator;