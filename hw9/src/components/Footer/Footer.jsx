import React from 'react';

const Footer = ({usersNum, postsNum}) => {
    return (
        <footer>
            <p>Users Total: {usersNum}</p>
            <p>Posts Total: {postsNum}</p>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
        </footer>
    );
};

export default Footer;