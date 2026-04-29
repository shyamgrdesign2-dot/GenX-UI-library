/**
 * @file NotFound.jsx
 * @description 404 Not Found page component with redirect to home
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React from 'react';
import NotFoundIcon from '../assets/notFound.svg';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();
  return (
    <div className='w-full h-full flex justify-center items-center bg-[#ffff] rounded-lg'>

      <div className='flex flex-col gap-[8px] justify-center items-center'>
        <img src={NotFoundIcon} alt='' className='w-[200px] h-[200px]' />

        <div className='flex flex-col gap-[4px]'>

          <div className="w-full text-[#1E232C] text-center font-poppins text-[30px] font-semibold leading-normal">Oops! Page Not Found</div>
          <div className='w-full text-[#8391A1] text-center font-poppins text-[14px] font-normal leading-[21px]'>
            The Page you’re looking for is on a break.
            <span className='ml-1 text-primary hover:underline cursor-pointer' onClick={() => navigate('/')}>Redirect to Home Screen!</span>
          </div>

        </div>
      </div>
    </div>
  )
}

export default NotFound