import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper.jsx';
import { WindowControls } from '#components';
import { socials } from '#constants';

const Contact = () => {
  return (
    <>
    <div id='window-header'>
        <WindowControls target='contact' />
        <h2>Contact Me</h2>
    </div>

    <div className='p-5 space-y-5'>
        <img src="/images/contact.png" alt="contact" className='w-20 rounded-full' />
        <h3>Let's Connect</h3>
        <p>Got a project in mind? Let's talk</p>
        <ul>
            {socials.map(({id, text, icon, bg, link}) => (
                <li key={id} style={{backgroundColor: bg}}>
                    <a href={link} target='_blank' rel='noopener noreferrer'>
                        <img src={icon} alt={text} className='size-5' />
                        <p>{text}</p>
                    </a>
                </li>
            ))}
        </ul>
    </div>
    </>
  )
}

const ContactWindow = WindowWrapper(Contact, 'contact');

export default ContactWindow;