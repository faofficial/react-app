import {useState} from "react";
import {useNavigate} from "react-router-dom";
import Button from "../components/Button";

function SaveConfig(){

const navigate = useNavigate()

    return(
<div>
    <Button children={"Lägg till Speech-to-text"} onClick={() => navigate(`/SaveSttConfig`)} /><br />
    <Button children={"Lägg till Large-language-model"} onClick={() => navigate(`/SaveLlmConfig`)} /><br />
    <Button children={"Lägg till Text-to-speech"} onClick={() => navigate(`/SaveTtsConfig`)} /><br />


    <Button onClick={() => navigate("/")}>Tillbaka</Button>


</div>
    );
}

export default SaveConfig;