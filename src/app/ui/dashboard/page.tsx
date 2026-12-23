'use client'
import React from 'react'
import axios from 'axios'

type Props = {}

async function createResume(){
  const resume = await axios.post('/api/auth/resume')
  console.log(`resume create -----> ${resume}`)
}

const page = (props: Props) => {
  return (
    <div>
      <button onClick={createResume}
        className='cursor-pointer active:scale-95 transition-all bg-green-400'
      >create resume</button>
    </div>
  )
}

export default page