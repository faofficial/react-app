import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Button from "../components/Button"

function DeleteModel(){     

    const [models, setModels] = useState([])
    const navigate = useNavigate()

    useEffect(() => {

        const fetchData = async () => {
            try{
        const res = await fetch("http://localhost:8080/getModels",{
            method:"GET",
            credentials:"include"
        });

        if(!res.ok){
            throw new Error("backend nere")
        }

        const data = await res.json();
        
        setModels(data)
            }catch(err){
                console.error("backend nere", err)
                setModels([
                    {id:1, name: "Stt model", description: "Detta är mockat data"},
                    {id:2, name: "Llm model", description: "Detta är mockat data"},
                    {id:3, name: "Tts model", description: "Detta är mockat data"}
                ])
            }
        }
        fetchData();
    },[]);

    return(
        <div>
            <h2>Sparade modeller</h2>
                 {models.map(model =>(
                    <div  key={model.id}>
                    <p>Model:  {model.name}</p>  <br />
                    <Button onClick={() => navigate("/")}>
                       Radera {model.name} <br /> 
                    </Button> </div>)) }
                    <br />
                    <Button onClick={() => navigate("/")}>Tillbaka</Button>
        </div>
    )
}

export default DeleteModel