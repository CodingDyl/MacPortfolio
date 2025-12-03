import React from 'react'
import useWindowStore from '#store/window.js';

const WindowControls = ({ target }) => {
    const { closeWindow, minimizeWindow, maximizeWindow } = useWindowStore();

    const handleClose = (e) => {
        e.stopPropagation();
        closeWindow(target);
    };

    const handleMinimize = (e) => {
        e.stopPropagation();
        minimizeWindow(target);
    };

    const handleMaximize = (e) => {
        e.stopPropagation();
        maximizeWindow(target);
    };

    return (
        <div id='window-controls'>
            <button type='button' className='close' onClick={handleClose} aria-label='Close' />
            <button type='button' className='minimize' onClick={handleMinimize} aria-label='Minimize' />
            <button type='button' className='maximize' onClick={handleMaximize} aria-label='Maximize' />
        </div>
    )
}

export default WindowControls
