import React, { createContext, useContext, useState } from 'react'

const MicrositeContext = createContext()

export const useMicrosite = () => {
  const context = useContext(MicrositeContext)
  if (!context) {
    throw new Error('useMicrosite must be used within a MicrositeProvider')
  }
  return context
}

export const MicrositeProvider = ({ children }) => {
  const [microsites, setMicrosites] = useState([])
  const [currentMicrosite, setCurrentMicrosite] = useState(null)
  const [loading, setLoading] = useState(false)

  const createMicrosite = async (data) => {
    setLoading(true)
    try {
      // Simulate API call
      const newMicrosite = {
        micrositeId: `microsite-${Date.now()}`,
        userId: 'user-123',
        topic: data.topic,
        competitorUrl: data.competitorUrl,
        generatedContent: null,
        deploymentUrl: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      setMicrosites(prev => [...prev, newMicrosite])
      setCurrentMicrosite(newMicrosite)
      return newMicrosite
    } finally {
      setLoading(false)
    }
  }

  const generateContent = async (micrositeId, prompt) => {
    setLoading(true)
    try {
      // Simulate content generation
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const content = {
        homepage: `# Welcome to ${prompt}\n\nThis is your AI-generated homepage content...`,
        about: `# About Us\n\nLearn more about our mission and values...`,
        contact: `# Contact Us\n\nGet in touch with our team...`,
        pages: [
          {
            title: 'Features',
            content: `# Features\n\nDiscover our amazing features...`
          },
          {
            title: 'Blog',
            content: `# Blog\n\nRead our latest insights...`
          }
        ]
      }

      setMicrosites(prev => 
        prev.map(site => 
          site.micrositeId === micrositeId 
            ? { ...site, generatedContent: content, updatedAt: new Date().toISOString() }
            : site
        )
      )

      if (currentMicrosite?.micrositeId === micrositeId) {
        setCurrentMicrosite(prev => ({ ...prev, generatedContent: content }))
      }

      return content
    } finally {
      setLoading(false)
    }
  }

  const deployMicrosite = async (micrositeId) => {
    setLoading(true)
    try {
      // Simulate deployment
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const deploymentUrl = `https://${micrositeId}.vercel.app`
      
      setMicrosites(prev => 
        prev.map(site => 
          site.micrositeId === micrositeId 
            ? { ...site, deploymentUrl, updatedAt: new Date().toISOString() }
            : site
        )
      )

      if (currentMicrosite?.micrositeId === micrositeId) {
        setCurrentMicrosite(prev => ({ ...prev, deploymentUrl }))
      }

      return deploymentUrl
    } finally {
      setLoading(false)
    }
  }

  const value = {
    microsites,
    currentMicrosite,
    loading,
    createMicrosite,
    generateContent,
    deployMicrosite,
    setCurrentMicrosite
  }

  return (
    <MicrositeContext.Provider value={value}>
      {children}
    </MicrositeContext.Provider>
  )
}