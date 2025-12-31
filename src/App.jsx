import { useState, useCallback, useEffect, useRef, use} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8) 
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [password, setPassword] = useState('')

const passwordRef = useRef(null)  

const generatePassword = useCallback(() => {
    let pass = '' 
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    
    if (numberAllowed) {
      str += '0123456789'
    }
    if (characterAllowed) {
      str += '!@#$%^&*()_+~`|}{[]:;?><,./-='
    }
    
    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
}, [length, numberAllowed, characterAllowed] ) //dependencies in []

useEffect(() => {
  generatePassword()
}, [length, numberAllowed, characterAllowed,])

const copyPasswordtoClipboard = () => {
  window.navigator.clipboard.writeText(password)
  passwordRef.current?.select()
} 

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
    <h1 className='text-white text-center my-3'>Password generator</h1>
      <div className="bg-gray-800 shadow rounded-lg overflow-hidden mb-4">
        <div className="flex">
          <input 
            type="text" 
            value={password}
            className='bg-white rounded-lg outline-none w-full py-1 px-3'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />

          <button onClick={copyPasswordtoClipboard}
            className='rounded-lg outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy
          </button>
        </div>

        <div className='mt-4'>
          <div className='bg-gray-800 flex items-center gap-x-3 text-sm'>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer mr-3'
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label htmlFor='length'>Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-4 mt-3 text-sm'>
            <div className='bg-gray-800 flex items-center gap-x-1'>
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
              />
              <label>Numbers</label>
            </div>

            <div className='bg-gray-800 flex items-center gap-x-1'>
              <input
                type="checkbox"
                checked={characterAllowed}
                id="characterInput"
                onChange={() => setCharacterAllowed((prev) => !prev)}
              />
              <label htmlFor="characterInput">Characters</label>
            </div>
          </div>
        </div>
      </div>
</div>
  )
}

export default App
