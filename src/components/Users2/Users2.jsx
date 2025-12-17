import React, { use } from 'react';

const Users2 = ({usersPromise}) => {
    const users = use(usersPromise);

    console.log('users2 suspense load data', users);
    return (
        <div>
            <h2>This is users2 data.</h2>
        </div>
    );
};

export default Users2;