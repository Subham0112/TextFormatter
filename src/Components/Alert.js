import React from 'react'

function Alert({alert}) {
let alertMsg="";
if (alert!=null) {
  alertMsg =<div className={`alert alert-${alert.type} alert-dismissible fade show mb-0`} role='alert'> {alert.message} 
  </div>

}else{
    alertMsg="";
}

  return (
  <div className='mb-3' style={{height:'50px'}}>
    {alertMsg}  
  </div>
  )
}

export default Alert;
