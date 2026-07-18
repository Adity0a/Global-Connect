import React from 'react'
import CloseIcon from '@mui/icons-material/Close';

const Modal = (props) => {
  return (
    <div className='bg-black/60 fixed top-0 left-0 inset-0 z-[9999] flex justify-center items-center backdrop-blur-sm'>
        <div className='w-[95%] md:w-[50%] max-h-[90vh] bg-white rounded-xl flex flex-col overflow-hidden shadow-2xl'>
            <div className='flex justify-between p-6 border-b'>
                <div className='flex gap-4 items-center'>
                    <div className='text-xl font-bold text-gray-800'>{props.title}</div>
                </div>
                <div onClick={()=>props.closeModal()} className='cursor-pointer text-gray-500 hover:text-black transition-colors'>
                  <CloseIcon/>
                </div>
            </div>
            <div className='flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200'>
                {props.children}
            </div>
        </div>
    </div>
  ) 
}

export default Modal
