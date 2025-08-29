import React from 'react'
import logo from './../../assets/logo.svg'
import resta from './../../assets/resta.svg'
import russia from './../../assets/russia.svg'
import suppers from './../../assets/suppers.svg'
import flag from './../../assets/flag.svg'
import Froma from './../../assets/Froma.svg'
const Header = () => {
  return (
    <>
      <header>
        <div className='container'>
          <div className='blor'>
            <h1 className='h1'>LOGO</h1>
            <h2 className='h2'>Lorem Ipsum <span className='span'>is</span>
              simply</h2>
            <div className='div_p'>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
              <button className='button'>SERVICES</button>
                <h4 className='about'>ABOUT US</h4>      
            </div>
            <div className='img'>
              <img src={logo} alt="logo" />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
