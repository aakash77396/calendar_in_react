import React from 'react'
import { useState } from 'react'

function Calendar() {

  const [months, setMonths] = useState(1);
  // const today = new Date();

  const info = [
    { date: "15-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "16-07-2026", work: { first: "Task 1", second: "Task2", Third: "Task3" } },
    { date: "17-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "18-07-2026", work: { first: "Task 1", second: "Task2", Third: "Task3",Fourth:"Task4" } },
    { date: "19-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "20-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "21-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "22-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "23-07-2026", work: { first: "Task 1", second: "Task2" } },
    { date: "24-07-2026", work: { first: "Task 1", second: "Task2" } },
    
  ]

  // console.log(info);
  const clm = [];

  info.forEach((data, i) => {
    const [day, month, year] = data.date.split("-");
    const date = new Date(year, month - 1, day);
    const weekDay = date.getDay(); // 0:sunday, 1:monday, 2:Tuesday, 3:Wednesday, 4:Thursday, 5:Friday, 6:Saturday
    clm.push({
      ...data,
      weekDay,
    });

  })

  console.log(clm);

  return (
    <div className=' w-full overflow-x-scroll '>
      <select name="month" id="month" className='p-2 mb-2 border ' onChange={(e) => { setMonths(e.target.value) }} >
        <option value="">Select Months</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>

      <div className='flex text-center  bg-gray-100 '>
        {clm.map((data, i) => {
          return (
            <div key={i} className={`border relative min-w-45 ${data.weekDay === 0 || data.weekDay=== 6 ? "  bg-red-100 z-10": ""}`} >
              <h1 className='bg-amber-500 border-b'>{data.date}</h1>
              {Object.entries(data.work).map(([key, value],index) => {
                return (
                  <div key={index} className=' relative z-1'>
                    <h1 className=' p-2'>{key}</h1>
                    <p className='min-h-[10vh] mb-5 '>{value}</p>
                  </div>
                )
              })}

            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar
