import React, { useState } from 'react'

const VerificationNotification = ({message, setShowVerificationVisible, onConfirm}) => {

    const handleCancel = () => {
      setShowVerificationVisible(false)
    }

    const handleOkay = () => {
      if (onConfirm)
        onConfirm()

      setShowVerificationVisible(false)
    }

    return (
      <div className="fixed inset-0 z-50">
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Modal */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                        w-140 h-70 bg-white rounded-xl shadow-lg flex flex-col">
          <p className='absolute top-2/5 left-1/2 -translate-x-1/2 font-semibold text-center text-[20px]'>{message}</p>
          <div className='flex gap-10 absolute w-full bottom-5 justify-end right-5'>
              <button onClick={() => handleOkay()} className='bg-blue-500 hover:bg-blue-400 text-white p-2 rounded-lg font-semibold cursor-pointer hover:scale-110 transition-all duration-300'>Okay</button>
              <button onClick={() => handleCancel()} className='bg-red-600 hover:bg-red-900 text-white p-2 rounded-lg font-semibold cursor-pointer hover:scale-110 transition-all duration-300'>Cancel</button>
          </div>
          
        </div>


      </div>
    )
}

export default VerificationNotification
