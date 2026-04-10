import {useNavigate} from "react-router-dom";
import Button from "../components/Button";

function Home(){

    const navigate = useNavigate();

    return(
        <div>
            <h2>Välkommen</h2>

            <Button children={"Gå till spara konfiguration"} onClick={() => navigate("/SaveConfig")} /><br />
            <Button children={"Gå till sparade modeller"} onClick={() => navigate("/DeleteModel")} /><br />
            <Button children={"Gå till sparade demos"} onClick={() => navigate("/DeleteDemo")} />
        </div>
    )
}

export default Home