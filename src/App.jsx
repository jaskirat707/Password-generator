import React, { useEffect, useRef, useState } from 'react'

function App() {

  const Maxlimit=100;
  const [Password,SetPassword]=useState('');
  const [length,Setlength]=useState(8);
  const [isNumberAllowed,SetisNumberAllowed]=useState(false);
  const [isCharacterAllowed,SetisCharacterAllowed]=useState(false);

  const [SavedPasswords,SetSavePasswords]=useState([]);
  const passwordref=useRef(null);

  const copyPasswordtoClipboard=()=>{
    passwordref.current.select();
    passwordref.current.setSelectionRange(0,Maxlimit);
    navigator.clipboard.writeText(Password);
  };

  const generatePassword=()=>{
    let pass='';
    let str="abcdefghijkmnopqrstuvwxyzABCDEFGHIJKMNOPQRSTUVWXYZ";
    if(isNumberAllowed) str+="0123456789";
    if(isCharacterAllowed) str+="!~@#$%&*^";

    for(let i=0;i<length;i++)
    {
      let randomIndex=Math.floor(Math.random()*str.length);
      let characterPicked=str.charAt(randomIndex);
      pass+=characterPicked;
    }
    SetPassword(pass);
  }

  useEffect(()=>{
    generatePassword();
  },[length,isNumberAllowed,isCharacterAllowed]);

  return (
    <div className='w-screen min-h-screen bg-[#111] flex justify-center  text-[#ffffff] font-sans pt-6 '>
      <div className='w-210 flex flex-col p-5' >

            <h1 className='text-3xl font-sans font-bold text-center'>Password Generator</h1>

            <input
            ref={passwordref} 
            className=' py-2 mt-6 mb-6 bg-gray-200 rounded-md text-black p-3 outline-none border-none' 
            type="text" 
            placeholder='password'
            value={Password} 
            readOnly />

            <input
            className="mb-6" 
            onChange={(e)=>Setlength(e.target.value)}
            min={0}
            max={Maxlimit}
            value={length}
            type="range" />

            <label className="flex  items-center text-lg gap-1 mb-9 select-none" htmlFor="number">
              <input 
              className="w-4 h-4" 
              type="checkbox" 
              id='number'
              checked={isNumberAllowed}
              onChange={(e)=>SetisNumberAllowed(e.target.checked)} 
              />
              Number Allowed
            </label>

            <label className="flex  items-center text-lg gap-1 select-none" htmlFor="character">
            <input 
            className="w-4 h-4" 
            type="checkbox" 
            id="character"
            checked={isCharacterAllowed}
            onChange={(e)=>SetisCharacterAllowed(e.target.checked)} 
            />
            Character Allowed
            </label>

            <button 
            onClick={copyPasswordtoClipboard}
            className=' px-full py-2  bg-blue-600 text-[1.2rem] mt-6 rounded-md transition-transform hover:scale-[1.02]'>
            Copy Password
            </button>

            <button 
            onClick={()=>{Setlength(8); SetisCharacterAllowed(false); SetisNumberAllowed(false)}} 
            className=' px-full py-2  bg-blue-600 text-[1.2rem] mt-6 rounded-md hover:scale-[1.02]' >
            Reset Password
            </button>

            <button 
            onClick={()=>SetSavePasswords([...SavedPasswords,Password])} 
            className=' px-full py-2  bg-blue-600 text-[1.2rem] mt-6 rounded-md hover:scale-[1.02] '>
            Save Password
            </button>

            {
              SavedPasswords.map((password)=><h1 key={password}>{password}</h1>)
            }
      </div>
    </div>
  )
}

export default App