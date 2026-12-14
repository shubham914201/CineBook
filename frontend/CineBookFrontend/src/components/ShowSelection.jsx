import { useState } from 'react'
import './ShowSelection.css'
const ShowSelection = () => {

    const[date, setDate]=useState("")
    const[time, setTime]=useState("")

    const timings=[
        "10:00 AM",
        "1:00 PM",
        "4:00 PM",
        "7:00 PM",
         "10:00 PM",
    ]
  return (
    <div className="show-selection">
        <h1>Select Your Show</h1>

       <div className="date-section">
        <h1>Select Date</h1>

        <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

    </div>
       
       <div className="time-section">
         <h3>Select Time</h3>
         <div className="time-container">
         {timings.map((t)=>{
            return <button
                   key={t}
                   onClick={()=>setTime(t)}
                    >
                        {t}
                    </button>
         })}
         </div>
         </div>

         <div className="selected-show">
         <h3>Selected Show</h3>

         <p>Date: {date}</p>
         <p>Time: {time}</p>
         </div>

         <button disabled={!date||!time}>
            continue
         </button>
    </div>
  )
}

export default ShowSelection