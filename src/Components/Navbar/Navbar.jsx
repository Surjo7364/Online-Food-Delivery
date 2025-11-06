import React, { useContext } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { StoreContext } from '../../Components/Context/StoreContext'

const Navbar = ({setShowLogin}) => {
    const {addToCart,cartItems} = useContext(StoreContext);
    return (
        <>

            <div className='navbar'>
                <Link to="/"><h1 className='navbar-logo'>logo</h1></Link>
                <ul className='navbar-menu'>
                    <a href="/">Home</a>
                    <a href="#explore-menu">Menu</a>
                    <a href="#app-download">Mobile-app</a>
                    <a href="#footer">Contact</a>
                </ul>
                <div className='navbar-right'>
                    <div className='navbar-search-container'>
                        <input type="text"  className='navbar-search' placeholder=    "Search...."></input>
                        <img className='navbar-left' src={assets.search_icon} alt="" />
                    </div>
                    <div className='navbar-search-icon'>
                       <Link to="/cart"> <img src={assets.basket_icon} alt="" /></Link>
                        {Object.keys(cartItems).length ?(<div className='dot'></div>):(<div></div>)} 
                    </div>
                    <button onClick={() => setShowLogin(true)} >sign-in</button>
                </div>
            </div>

        </>
    )
}

export default Navbar
