const Watch = ({watch}) => {
    // const {name , price} =watch;
    return (
        <div>
            <h2>Watches: {watch.name}</h2>
            <p>Price: {watch.price}</p>
        </div>
    );
};

export default Watch;