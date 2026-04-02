import {useNavigate} from "react-router-dom";
import Button from "../components/Button";

function Home(){

    const navigate = useNavigate();

    return(
        <div>
            <h2>Välkommen till denna sida</h2>

            <Button onClick={() => navigate("/SaveConfig")} >Gå till spara konfiguration</Button><br />
            <Button onClick={() => navigate("/DeleteModel")}>Gå till radera modell</Button><br />
            <Button onClick={() => navigate("/DeleteDemo")}>Gå till radera demo</Button>
        </div>
    )
}

export default Home