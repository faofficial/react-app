import {useState} from 'react'
import {useNavigate} from "react-router-dom"
import Button from '../components/Button'

function SaveSttConfig(){

    const [name, setName] = useState("")
    const [runtime, setRuntime] = useState("")
    const [provider, setProvider] = useState("")
    const [apiType, setApiType] = useState("") 
    const [model, setModel] = useState("")
    const [enabled, setEnabled] = useState(false)
    const [version, setVersion] = useState("")
    const [description, setDescription] = useState("")
    const [url, setUrl] = useState("")
    const [language, setLanguage] = useState("")
    const [supportStreaming, setSupportStreaming] = useState(false)
    const navigate = useNavigate()

    const saveSttConfig = async () => {
        try{
        await fetch("http://localhost:8080/saveStt",{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({
                name: name,
                runtime: runtime,
                provider: provider,
                apiType: apiType,
                model: model,
                enabled: enabled,
                version: version,
                description: description,
                url: url,
                language: language,
                supportStreaming: supportStreaming
            })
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
            <h2>Lägg till en Speech-to-text model</h2>
            
            <Button onClick={saveSttConfig}>Spara</Button>
        </div>
    )
}

export default SaveSttConfig