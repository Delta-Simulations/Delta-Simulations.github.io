import './index.scss'
import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './Pages/Home'
import { Render } from './hooks/render'
import BackgroundVideo from './components/backgroundVideo'
import { ButtonBar } from './components/ButtonBar'
import { ExtButton, NavButton } from './components/NavButton'
import { About } from './Pages/About'
import { Contact } from './Pages/Contact'


const Main = () => {
  const logo = <img src="/LOGO_Blank.png" className="w-20 logo-image" alt="" />

  const navButtons = (
    <>
      <ExtButton text="Donate" to="https://www.paypal.com/donate/?hosted_button_id=UJLMCHJUPRTAE" newTab />
      <NavButton text="About Us" to="/about" />
      <NavButton text="Contact" to="/contact" />
      <ExtButton text="Docs" to="https://docs.deltasimulations.ca/" />
    </>
  )

  const [scroll, setScroll] = useState<number>(0)

  return (
    <BrowserRouter>
      <BackgroundVideo videoSource="/WebsiteTrailer.mp4" playbackSpeed={1} setScrollPosition={setScroll}>
        <ButtonBar buttons={navButtons} logo={logo} fillBg={scroll !== 0} />
       
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BackgroundVideo>
    </BrowserRouter>
  )
}

Render(<Main />)
