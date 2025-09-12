import { useState } from 'react'
import BullCanvas from './components/BullCanvas'
import AssetSelector from './components/AssetSelector'

import './styles/main.css'
import { motion } from 'framer-motion'

const NoneItem = () => (
  <div style={{ 
    width: '100%', 
    height: '100%', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center' 
  }}>
    <span style={{ 
      fontSize: '24px', 
      color: '#008678', 
      fontWeight: 'bold' 
    }}>
      ✕
    </span>
  </div>
)

const backgroundItems = [
  { name: 'None', src: null, icon: <NoneItem />, isNone: true },
  { name: 'Background-1', src: '/assets/bg/bg-1.png' },
  { name: 'Background-2', src: '/assets/bg/bg-2.png' },
  { name: 'Background-3', src: '/assets/bg/bg-3.png' },
  { name: 'Background-4', src: '/assets/bg/bg-4.png' },
  { name: 'Background-5', src: '/assets/bg/bg-5.png' },
  { name: 'Background-6', src: '/assets/bg/bg-6.png' },
  { name: 'Background-7', src: '/assets/bg/bg-7.png' },
  { name: 'Background-8', src: '/assets/bg/bg-8.png' },
]

function App() {
  const [bullState, setBullState] = useState({
    body: '/assets/body/bull-1.png',
    backgroundColor: null,
    backgroundTexture: null,
    clothes: null,
    hat: null,
    glasses: null,
    misc: null
  })

  const bodyItems = [
    { name: 'Body-1', src: '/assets/body/bull-1.png' },
    { name: 'Body-2', src: '/assets/body/bull-2.png' },
    { name: 'Body-3', src: '/assets/body/bull-3.png' },
    { name: 'Body-4', src: '/assets/body/bull-4.png' },
    { name: 'Body-5', src: '/assets/body/bull-5.png' },
    { name: 'Body-6', src: '/assets/body/bull-6.png' },
  ]

  const clothingItems = [
    { name: 'None', src: null, icon: <NoneItem />, isNone: true },
    { name: 'Top-1', src: '/assets/clothes/tshirt-blue.png' },
    { name: 'Top-2', src: 'assets/clothes/tshirt-green.png' },
    { name: 'Top-3', src: 'assets/clothes/tshirt-purple.png' },
    { name: 'Top-4', src: 'assets/clothes/tshirt-pink.png' },
    { name: 'Top-5', src: 'assets/clothes/tshirt-yellow.png' },
    { name: 'Top-6', src: 'assets/clothes/tshirt-bitlock.png' },
    { name: 'Top-7', src: 'assets/clothes/tshirt-us.png' },
    { name: 'Top-8', src: 'assets/clothes/tshirt-it.png' },
    { name: 'Top-9', src: 'assets/clothes/tshirt-fr.png' },
    { name: 'Top-10', src: 'assets/clothes/tshirt-de.png' },
    { name: 'Top-11', src: 'assets/clothes/tshirt-tr.png' },
    { name: 'Top-12', src: 'assets/clothes/tshirt-slo.png' },
    { name: 'Top-13', src: 'assets/clothes/tshirt-cro.png' },
    { name: 'Top-14', src: 'assets/clothes/tshirt-br.png' },
    { name: 'Top-15', src: 'assets/clothes/shirt-flowers.png' },
    { name: 'Top-16', src: 'assets/clothes/shirt-purple.png' },
    { name: 'Top-17', src: 'assets/clothes/shirt-pink.png' },
    { name: 'Top-18', src: 'assets/clothes/shirt-green.png' },
    { name: 'Top-19', src: 'assets/clothes/shirt-orange.png' },
    { name: 'Top-20', src: 'assets/clothes/shirt-dollars.png' },
    { name: 'Top-21', src: 'assets/clothes/shirt-bitlock.png' },
    { name: 'Top-22', src: 'assets/clothes/shirt-bitlock-red.png' },
    { name: 'Top-23', src: 'assets/clothes/shirt-one-piece.png' },
    { name: 'Top-24', src: 'assets/clothes/suit-black.png' },
    { name: 'Top-25', src: 'assets/clothes/suit-brown.png' },
    { name: 'Top-26', src: 'assets/clothes/suit-grey.png' },
    { name: 'Top-27', src: 'assets/clothes/suit-blue.png' },
    { name: 'Top-28', src: 'assets/clothes/suit-white.png' },
    { name: 'Top-29', src: 'assets/clothes/suit-bitlock.png' },
  ]

  const hatItems = [
    { name: 'None', src: null, icon: <NoneItem />, isNone: true },
    { name: 'Hat-1', src: '/assets/hats/hat-black.png' },
    { name: 'Hat-2', src: '/assets/hats/hat-blue.png' },
    { name: 'Hat-3', src: '/assets/hats/hat-red.png' },
    { name: 'Hat-4', src: '/assets/hats/hat-green.png' },
    { name: 'Hat-5', src: '/assets/hats/hat-ibiza.png' },
    { name: 'Hat-6', src: '/assets/hats/hat-mafia-1.png' },
    { name: 'Hat-7', src: '/assets/hats/hat-mafia-2.png' },
    { name: 'Hat-8', src: '/assets/hats/hat-one-piece.png' },
    { name: 'Hat-9', src: '/assets/hats/hat-alien-1.png' },
    { name: 'Hat-10', src: '/assets/hats/hat-alien-2.png' },
    { name: 'Hat-11', src: '/assets/hats/hat-alien-3.png' },
  ]

  const glassesItems = [
    { name: 'None', src: null, icon: <NoneItem />, isNone: true },
    { name: 'Glasses-1', src: '/assets/glasses/glasses-1.png' },
    { name: 'Glasses-2', src: '/assets/glasses/glasses-2.png' },
    { name: 'Glasses-3', src: '/assets/glasses/glasses-3.png' },
    { name: 'Glasses-4', src: '/assets/glasses/glasses-4.png' },
    { name: 'Glasses-5', src: '/assets/glasses/glasses-5.png' },
    { name: 'Glasses-6', src: '/assets/glasses/glasses-6.png' },
    { name: 'Glasses-7', src: '/assets/glasses/glasses-7.png' },
    { name: 'Glasses-8', src: '/assets/glasses/glasses-8.png' },
    { name: 'Glasses-9', src: '/assets/glasses/glasses-9.png' },
    { name: 'Glasses-10', src: '/assets/glasses/glasses-10.png' },
    { name: 'Glasses-11', src: '/assets/glasses/glasses-11.png' },
    { name: 'Glasses-12', src: '/assets/glasses/glasses-12.png' },
  ]

  const miscItems = [
    { name: 'None', src: null, icon: <NoneItem />, isNone: true },
    { name: 'Misc-1', src: '/assets/misc/misc-mouth.png' },
    { name: 'Misc-2', src: '/assets/misc/misc-chain.png' },
    { name: 'Misc-3', src: '/assets/misc/misc-war.png' },
    { name: 'Misc-4', src: '/assets/misc/misc-earring-1.png' },
    { name: 'Misc-5', src: '/assets/misc/misc-earring-2.png' },
  ]

  const handleReset = () => {
    setBullState({
      body: '/assets/body/bull-1.png',
      backgroundColor: null,
      backgroundTexture: null,
      clothes: null,
      hat: null,
      glasses: null,
      misc: null
    })
  }

  const handleRandomize = () => {
    // Misc itemlerden belirli öğeleri filtrele
    const filteredMiscItems = miscItems.filter(item => {
      const excludedItems = ['misc-1.png', 'misc-4.png', 'misc-5.png'];
      return !excludedItems.some(excluded => item.src?.includes(excluded));
    });

    setBullState({
      ...bullState,
      body: bodyItems[Math.floor(Math.random() * bodyItems.length)]?.src,
      clothes: clothingItems[Math.floor(Math.random() * clothingItems.length)]?.src,
      hat: hatItems[Math.floor(Math.random() * hatItems.length)]?.src,
      glasses: glassesItems[Math.floor(Math.random() * glassesItems.length)]?.src,
      misc: filteredMiscItems[Math.floor(Math.random() * filteredMiscItems.length)]?.src,
      backgroundColor: backgroundItems[Math.floor(Math.random() * backgroundItems.length)]?.src,
    })
  }

  const handleDownload = async () => {
    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = 1500
    tempCanvas.height = 1500
    const tempCtx = tempCanvas.getContext('2d')
    
    tempCtx.fillStyle = '#000000'
    tempCtx.fillRect(0, 0, 1500, 1500)
    
    const loadAndDrawImage = (src) => {
      return new Promise((resolve, reject) => {
        if (!src) resolve()
        const img = new Image()
        img.onload = () => {
          tempCtx.drawImage(img, 0, 0, 1500, 1500)
          resolve()
        }
        img.onerror = reject
        img.src = src
      })
    }

    try {
      // Draw in correct order: background first (en arkaya), then character parts
      await loadAndDrawImage(bullState.backgroundColor)
      await loadAndDrawImage(bullState.body)
      await loadAndDrawImage(bullState.clothes)
      await loadAndDrawImage(bullState.hat)
      await loadAndDrawImage(bullState.glasses)
      await loadAndDrawImage(bullState.misc)

      const fallbackDownload = () => {
        const link = document.createElement('a')
        link.download = 'my-bitlock-bull.png'
        link.href = tempCanvas.toDataURL('image/png', 1.0)
        link.click()
      }

      // Modern browsers - let user choose save location
      if ('showSaveFilePicker' in window) {
        try {
          const fileHandle = await window.showSaveFilePicker({
            suggestedName: 'my-bitlock-bull.png',
            types: [{
              description: 'PNG images',
              accept: { 'image/png': ['.png'] }
            }]
          })
          
          tempCanvas.toBlob(async (blob) => {
            const writable = await fileHandle.createWritable()
            await writable.write(blob)
            await writable.close()
          }, 'image/png', 1.0)
        } catch (err) {
          if (err.name !== 'AbortError') {
            fallbackDownload()
          }
        }
      } else {
        fallbackDownload()
      }
    } catch (error) {
      return
    }
  }

  return (
    <div className="playground">
      <div className="navbar">
        <img src="/assets/logo_bitlock.png" alt="Bitlock Logo" className="logo" />
        <h1 className="title">Create your Bitlock Avatar</h1>
      </div>

      <div className="game-zone">
        <div className="customization-area">
          <div className="canvas-box">
            <BullCanvas state={bullState} />
          </div>
          
          <div className="action-buttons">
            <button className="fun-btn" onClick={handleReset}>
              Reset Bull ↺
            </button>
            <button className="fun-btn" onClick={handleRandomize}>
              Generate Random ⚄
            </button>
            <button className="fun-btn" onClick={handleDownload}>
              Download ↓
            </button>
          </div>
        </div>

        <div className="wardrobe-area">
          <div className="wardrobe-content">
            <AssetSelector 
              category="Background"
              selected={bullState.backgroundColor}
              onChange={(backgroundColor) => setBullState({...bullState, backgroundColor})}
              items={backgroundItems}
            />

            <AssetSelector 
              category="Body"
              selected={bullState.body}
              onChange={(body) => setBullState({...bullState, body})}
              items={bodyItems}
            />

            <AssetSelector 
              category="Clothes"
              selected={bullState.clothes}
              onChange={(clothes) => setBullState({...bullState, clothes})}
              items={clothingItems}
            />

            <AssetSelector 
              category="Hats"
              selected={bullState.hat}
              onChange={(hat) => setBullState({...bullState, hat})}
              items={hatItems}
            />

            <AssetSelector 
              category="Glasses"
              selected={bullState.glasses}
              onChange={(glasses) => setBullState({...bullState, glasses})}
              items={glassesItems}
            />

            <AssetSelector 
              category="Misc"
              selected={bullState.misc}
              onChange={(misc) => setBullState({...bullState, misc})}
              items={miscItems}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App