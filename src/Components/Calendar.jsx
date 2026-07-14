import React from 'react'

function Calendar() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  const info = [
    { date: "14-07-2026", work: "task 1" },
    { date: "15-07-2026", work: "task 2" },
    { date: "16-07-2026", work: "task 3" },
    { date: "17-07-2026", work: "task 4" },
    { date: "18-07-2026", work: "" },
    { date: "19-07-2026", work: "" },
    { date: "20-07-2026", work: "task 5" },
    { date: "21-07-2026", work: "task 6" },
    { date: "23-07-2026", work: "task 8" },
    { date: "24-07-2026", work: "task 9" },
    { date: "25-07-2026", work: "task 10" },
    { date: "26-07-2026", work: "task 11" },
    { date: "27-07-2026", work: "task 12" },
    { date: "28-07-2026", work: "task 13" },
  ]

  const rows = [];
  let row = new Array(7).fill(null);

  info.forEach((item) => {
    const [day, month, year] = item.date.split("-");
    const date = new Date(year, month - 1, day);

    const weekDay = date.getDay(); // 0:sunday......6:saturday

    row[weekDay] = item;

    if (weekDay === 6) {
      rows.push(row);
      row = new Array(7).fill(null);
    }

  });

  if (row.some((cell) => cell != null)) {
    rows.push(row);
  };

  return (
    <div className=' text-center' >

      <table>
        <thead>
          <tr className='bg-amber-500 ' >
            {days.map((d) => {
              return (
                <th className='px-12 border' key={d}>{d}</th>
              )
            })}

          </tr>
        </thead>
        <tbody>
          {rows.map((week, i) => {
            return (
              <tr key={i}>
                {week.map((item, j) => {
                  return (
                    <td className={`p-2 border ${ j == 0 || j==6 ? "bg-red-200" : " "}`} key={j}>
                      {item && (
                        <>
                          <p>{item.date}</p>
                          <p>{item.work}</p>
                        </>
                      )}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>

    </div>
  )
}

export default Calendar
