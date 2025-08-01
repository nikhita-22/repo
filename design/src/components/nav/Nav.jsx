import React from 'react'
import './Nav.css'

const nav = () => {
  return (
    <div>
  <header class="topbar">
    <div class="logo">MY LOGO</div>

    <div class="search-container">
      <select class="category">
        <option>All Category</option>
        <option>Design</option>
        <option>Development</option>
        <option>Marketing</option>
      </select>
      <input type="text" placeholder="Search here ..." class="search-input" />
      <i class="fas fa-search search-icon"></i>
    </div>

    <nikki class="nikki-links">
      <a href="#">DASHBOARD</a>
      <a href="#">MY WORK</a>
      <a href="#">CONTRACTS</a>
      <i class="fas fa-bell"></i>
      <i class="fas fa-user"></i>
    </nikki>
  </header></div>
  )
}

export default nav
