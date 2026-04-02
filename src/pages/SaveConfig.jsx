import {useState} from "react";
import {useNavigate} from "react-router-dom";
import Button from "../components/Button";

function SaveConfig(){

const navigate = useNavigate()

    return(
<div>
    <Button onClick={() => navigate(`/SaveSttConfig`)}>Lägg till Speech-to-text</Button><br />
    <Button onClick={() => navigate(`/SaveLlmConfig`)}>Lägg till Large-language-model</Button><br />
    <Button onClick={() => navigate(`/SaveTtsConfig`)}>Lägg till Text-to-speech</Button><br />
    <Button onClick={() => navigate("/")}>Tillbaka</Button>
</div>
    );
}

export default SaveConfig;