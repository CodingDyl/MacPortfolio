import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx';
import { WindowControls } from '#components';
import useWindowStore from '#store/window.js';

const Image = () => {
    const { windows } = useWindowStore();
    const data = windows.imgfile?.data;

    if (!data) return null;

    return (
        <>
            <div id='window-header'>
                <WindowControls target='imgfile' />
                <p>{data.name}</p>
                <div />
            </div>

            <div className='preview'>
                <img src={data.imageUrl} alt={data.name} />
            </div>
        </>
    )
}

const ImageWindow = WindowWrapper(Image, 'imgfile');

export default ImageWindow;

