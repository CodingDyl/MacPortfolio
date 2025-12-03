import React from 'react'
import { Welcome, Dock, Navbar, Home } from '#components';
import gsap from 'gsap';
import { Terminal, Safari, Resume, Finder, Text, Image, Contact, Photos } from '#windows';
import { Draggable } from 'gsap/Draggable';


gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />
      <Home />
      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Photos />
    </main>
  )
}

export default App