import {useState} from 'react'
import {useNavigate} from "react-router-dom"
import Form from '../components/Form'

function SaveTtsConfig(){
const [formData, setFormData] = useState({})
    const navigate = useNavigate()

    const fields=[
    { name: "name", label: "Namn", type: "text" },
    { name: "runtime", label: "Runtime", type: "text" },
    { name: "provider", label: "Provider", type: "text" },
    { name: "apiType", label: "API type", type: "text" },
    { name: "model", label: "Model", type: "text" },
    { name: "enabled", label: "Enabled", type: "checkbox" },
    { name: "version", label: "Version", type: "text" },
    { name: "description", label: "Description", type: "text" },
    { name: "url", label: "Url", type: "text" },
    { name: "voice", label: "Voice", type: "text" },
    { name: "audioFormat", label: "Audio format", type: "text" }
    ]

    const saveTtsConfig = async () => {
        try{
        await fetch("http://localhost:8080/saveTts",{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify(formData)
        });
        
        } catch(err){
            alert("skickad till backend")
            console.error("backend nere", err)
            
        }
        navigate("/")
        //navigate("/SaveConfig")
    } 

    return(
        <div>
            <h2>Lägg till en Text-to-speech model</h2>
            <Form
            inputs={fields}
            formData={formData}
            setFormData={setFormData}
            handleSubmit={(e) => {
                e.preventDefault();
                saveTtsConfig();
            }}
            ></Form>
        </div>
    )
}

export default SaveTtsConfig