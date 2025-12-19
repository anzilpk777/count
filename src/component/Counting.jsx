import react, { useState } from 'react'

const Counting = () => {
    let [value, setvalue] = useState(0)
    let [value2, setvalue2] = useState()

    console.log(value);


    let incfun = () => {

        setvalue(value + 1)





    }


    let decfun = () => {

        setvalue(value - 1)

    }







    return (
        <>
            {/* <div>{value > 5 ? "greater than 5" : "less than 5"}</div> */}
            
<div className='counter-container'>
            <button className='control'
            onClick={decfun}>-</button>
          <button className='btn'>
            <button className='circle'>
                {value}
            </button></button>
           
            <button className='control'
            onClick={incfun}>+</button>
            </div>
            
        </>

    )
}


export default Counting


