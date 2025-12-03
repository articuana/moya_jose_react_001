function Card ({
    title,
    subTitle,
    color
}){
    return (
        <div className="card" style={{borderColor: color}}>
            <h2>{title}</h2>
            <p>{subTitle}</p>
        </div>
    )
}

export default Card