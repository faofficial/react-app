import {useState} from 'react'
import {useNavigate} from "react-router-dom"
import Form from '../components/Form'

function SaveLlmConfig(){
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
    { name: "temperature", label: "Temperature", type: "number" },
    { name: "maxTokens", label: "Max tokens", type: "number" },
    { name: "supportsTools", label: "Supports tools", type: "checkbox" }
    ]

    const saveLlmConfig = async () => {
        try{
        await fetch("http://localhost:8080/saveLlm",{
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
            <h2>Lägg till en Large language model</h2>
            <Form
            inputs={fields}
            formData={formData}
            setFormData={setFormData}
            handleSubmit={(e) => {
                e.preventDefault();
                saveLlmConfig();
            }}
            ></Form>
        </div>
    )
}

export default SaveLlmConfig