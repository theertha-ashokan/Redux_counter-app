import React, {useRef} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, reset,decrement, incrementByAmount } from '../redux/counterSlice'


function Counter() {
  //  to select state from redux storage
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch = useDispatch()
  const inputRef = useRef()

  const handleAmount = ()=>{
    if(inputRef.current.value){
      dispatch(incrementByAmount(+inputRef.current.value))
    }else{
      alert("input valid amount")
    }
  }

  return (
    <div className='d-flex justify-content-center align-items-center flex-column' style={{height:'100vh'}}>
        <h1>Counter App</h1>
        <div style={{display:'flex',justifyContent:'center',alignItems:"center",flexDirection:"column"}}className='border rounded p-5 m-5' >
            
            <h1 style={{fontSize:'100px',color:'red'}}>{count}</h1>
            <div style={{width:'700px'}} className='my-3 d-flex justify-content-between'>

                <button onClick={()=>dispatch(increment())} className='btn btn-success'>Increment</button>
                 <button onClick={()=>dispatch(reset())} className='btn btn-danger ms-2 text-light'>Reset</button>
                 <button onClick={()=>dispatch(decrement())} className='btn btn-warning ms-2 text-light'>Decrement</button>  

            </div>
            <div style={{width:'500px'}}className='my-3 d-flex justify-content-between align-items-center'>

                <input ref ={inputRef} type="text" className='form-control me-5' placeholder='increment counter amount'/>
                <button onClick={handleAmount} className='btn btn-primary'>increment by amount</button>

            </div>
        </div>
    </div>
  )
}

export default Counter