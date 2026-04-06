import React from 'react';

const SimpleFrom = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log('from submit');
        console.log(e.target.name.value);
        console.log(e.target.email.value);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" id="" placeholder='Your Name' />
                <br />
                <input type="email" name="email" id="" placeholder='Your Email' />
                <br />
                <input type="submit" value="submit" />

            </form>
        </div>
    );
};

export default SimpleFrom;