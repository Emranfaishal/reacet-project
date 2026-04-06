import React from 'react';

const Price = () => {
    const handleProductPrice = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        console.log(name, price, quantity);

    }
    return (
        <div>
            <form onSubmit={handleProductPrice}>
                <input type="text" name="name" id="" />
                <br />
                <input type="text" name="price" id="" />
                <br />
                <input type="number" name="quantity" id="" />
                <br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default Price;