import React from 'react';

const FromAction = () => {
    const handleAction = (forData) => {
        // console.log('Form action add');
        // forData.preventDefault();
        console.log(forData.get('name'));
        console.log(forData.get('email'));
    }
    return (
        <div>
            <form action="" onSubmit={handleAction}>
                <input type="text" name="name" id="" placeholder='Your Name' />
                <br />
                <input type="email" name="email" id="" placeholder='Your Email' />
                <br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default FromAction;