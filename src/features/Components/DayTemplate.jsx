import React from 'react'

const DayTemplate = ({title, tasks}) => {
  return (
    <>
    <div className='p-6'>
    <div className='min-w-2xl mx-auto bg-white shadow-mid rounded-xl p6 border-gray-200'>
     <h1 className='text-2xl font-bold text-gray-800'>{title}</h1>
    <ul className='space-y-3'>
        {tasks.map((task, i)=>
        (
            <li key={i}
            className='flex items-start gap-3 bg-gray-50 p-3 rounded-lg border-gray-200'
             >
                <span className='text-green-600 font-bold'>✔️</span>
                <span className='text-gray-700'>{task}</span>
            </li>
        )
        )}
    </ul>
    </div>
    </div>
    </>
  )
}

export default DayTemplate;
