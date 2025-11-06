import React, { useRef, useState, useEffect } from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
  const scrollRef = useRef(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(true)

  // Scroll functions
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -200, behavior: 'smooth' })
  }

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' })
  }

  // Check scroll position for hiding arrows
  const handleScroll = () => {
    const scrollElement = scrollRef.current
    const maxScroll = scrollElement.scrollWidth - scrollElement.clientWidth
    setShowLeft(scrollElement.scrollLeft > 50)
    setShowRight(scrollElement.scrollLeft < maxScroll - 50)
  }

  useEffect(() => {
    const scrollElement = scrollRef.current
    handleScroll()
    scrollElement.addEventListener('scroll', handleScroll)
    return () => scrollElement.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className='explore-menu' id="explore-menu">
      <h1>Explore Menu</h1>
      <p>Explore our menu to discover a variety of delicious dishes made just for you.</p>

      <div className="explore-menu-wrapper">
        {showLeft && (
          <button className="scroll-btn left" onClick={scrollLeft}>←</button>
        )}

        <div className='explore-menu-scroll' ref={scrollRef}>
          {menu_list.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)
              }
              className={`explore-menu-item ${category === item.menu_name ? 'active-border' : ''}`}
            >
              <img
                className={category === item.menu_name ? 'active' : ''}
                src={item.menu_image}
                alt={item.menu_name}
              />
              <p>{item.menu_name}</p>
            </div>
          ))}
        </div>

        {showRight && (
          <button className="scroll-btn right" onClick={scrollRight}>→</button>
        )}
      </div>
    </div>
  )
}

export default ExploreMenu
