function Card(props) {
    return (
            <div className='app'>
                <img src= {props.image} />
                <h1>Hello {props.name} </h1>
                <p>Welcome to React!!!</p>
            </div>
    );
}

export default Card;