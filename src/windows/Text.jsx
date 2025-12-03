import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx';
import { WindowControls } from '#components';
import useWindowStore from '#store/window.js';

const Text = () => {
    const { windows } = useWindowStore();
    const data = windows.txtfile?.data;

    if (!data) return null;

    return (
        <>
            <div id='window-header'>
                <WindowControls target='txtfile' />
                <h2>{data.name}</h2>
            </div>

            <div className='txt-content'>
                {data.image && (
                    <img src={data.image} alt={data.name} className='txt-image' />
                )}
                
                {data.subtitle && (
                    <h3 className='txt-subtitle'>{data.subtitle}</h3>
                )}

                {data.description?.map((paragraph, index) => (
                    <p key={index} className='txt-paragraph'>{paragraph}</p>
                ))}
            </div>
        </>
    )
}

const TextWindow = WindowWrapper(Text, 'txtfile');

export default TextWindow;

