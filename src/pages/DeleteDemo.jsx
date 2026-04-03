
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Button from "../components/Button"

function DeleteDemo(){     

    const [demos, setDemos] = useState([])
    const navigate = useNavigate()

    useEffect(() => {

        const fetchData = async () => {
            try{
        const res = await fetch("http://localhost:8080/getDemos",{
            method:"GET",
            credentials:"include"
        });

        if(!res.ok){
            throw new Error("backend nere")
        }

        const data = await res.json();
        
        setDemos(data)
            }catch(err){
                console.error("backend nere", err)
                setDemos([
                    {id:1, name: "Demo 1", description: "Detta är mockat data"},
                    {id:2, name: "Demo 2", description: "Detta är mockat data"},
                    {id:3, name: "Demo 3", description: "Detta är mockat data"}
                ])
            }
        }
        fetchData();
    },[]);

    return(
        <div>
            <h2>Sparade demos</h2>
            {demos.map(demo => (
            <div key={demo.id}>
            <p>Demo: {demo.name}</p>  <br />
            <Button onClick={() => navigate("/")}>
            Radera {demo.name} 
            </Button> </div>)) }
            <br />
            <Button onClick={() => navigate("/")}>Tillbaka</Button>
        </div>
    )
}

export default DeleteDemo