import Button from "./Button";

function Form({ inputs, formData, setFormData, handleSubmit}){

    const handleChange = (e) => {
      const {name, value, type, checked} = e.target;
      
      setFormData( prev => ({
        ...prev,
        [name]:type === "checkbox" ? checked : value
      }));
    };

    const renderInput = (field) =>{
        switch(field.type){
            case "checkbox":
                return(
                    <input 
                    type="checkbox"
                    name={field.name}
                    checked={formData[field.name] || false}
                    onChange={handleChange} 
                    />
                );
            
            case "select": 
            return(
                <select 
                name={field.name} 
                value={data[field.value] || ""} 
                onChange={handleChange}
                >
                {field.options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
                </select>
            )

            case "number": 
            return(
                <input 
                type="number"
                name={field.name}
                value={formData[field.name] || ""}
                onChange={handleChange}
                />
            )

            default:
                return(
                    <input 
                    type="text"
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    />
                )
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            {inputs.map(field => (
                <div key={field.name}>
                    <label>{field.label}: </label>
                    {renderInput(field)}
                </div>
            ))}
            <Button type="submit">Spara</Button>
        </form>
    )
}

export default Form