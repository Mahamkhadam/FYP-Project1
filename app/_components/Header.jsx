"use client"
import Image from 'next/image'

export default function Header() {
  return (
    <div className='flex justify-between p-5 shadow-sm'> 
        <Image src={'/logo.svg'} width={150} height={100} alt="AlphaWave logo" />
          <button className="bg-purple-500 text-white p-2 rounded">
            Get Started
          </button>
    </div>
  )
}
