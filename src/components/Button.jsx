function Button({children, onClick, disabled = false, ...rest}){

    return(
        <button onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
    )
}

export default Button 