import { useState } from 'react'
import './App.css'
import AIConversation from './components/AIConversation'
import RecommendationEngine from './components/RecommendationEngine'
import ObjectionHandling from './components/ObjectionHandling'
import SalesFunnel from './components/SalesFunnel'
import BusinessImpact from './components/BusinessImpact'
import BackgroundLayer from './components/BackgroundLayer'

function App() {
  const [activeSection, setActiveSection] = useState('problem')

  return (
    <div className="app">
      <BackgroundLayer />
      <nav className="nav">
        <button
          className={activeSection === 'problem' ? 'active' : ''}
          onClick={() => setActiveSection('problem')}
        >
          The Problem
        </button>
        <button
          className={activeSection === 'solution' ? 'active' : ''}
          onClick={() => setActiveSection('solution')}
        >
          The Solution
        </button>
      </nav>

      {activeSection === 'problem' && (
        <section className="section">
          <h1>Why E-Commerce Businesses Lose Sales</h1>
          <ul>
            <li>Customers leave without buying</li>
            <li>Customers can't find the right product</li>
            <li>Product information is overwhelming</li>
            <li>Human sales reps can't respond 24/7</li>
            <li>Unanswered objections kill the sale</li>
          </ul>
        </section>
      )}

      {activeSection === 'solution' && (
  <section className="section">
    <h1>Meet the AI Sales Agent</h1>
    <AIConversation />
    <RecommendationEngine />
    <ObjectionHandling />
    <SalesFunnel />
    <BusinessImpact />
  </section>
)}
    </div>
  )
}

export default App