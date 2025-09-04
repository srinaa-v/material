import { Button,IconButton,Stack} from '@mui/material'
import React from 'react'

function Demo() {
  return (
    <div>
        <h1>Material UI components</h1>
      <Button variant='text'>submit</Button>
      <Button variant='contained'>submit</Button>
      <Button variant='outlined'>submit</Button>

       <Button variant='contained' disabled>submit</Button>

       <Button variant='contained' href='#contact_us'>contact</Button>

       <Button variant='outlined' onClick={ () => { alert('Welcome to MUI');}}>submit</Button>
       <br />
       <hr />

       <Button variant='outlined' color='primary'>submit</Button>
       <Button variant='outlined' color='secondary'>submit</Button>
       <Button variant='outlined' color='error'>submit</Button>
       <Button variant='outlined' color='success'>submit</Button>
       <Button variant='outlined' color='warning'>submit</Button>

       <br />
       <hr />

       {/* <Button variant='outlined' color='primary' size='small'>submit</Button>
       <Button variant='outlined' color='primary' size='medium'>submit</Button>
       <Button variant='outlined' color='primary' size='large'>submit</Button>

       <br />
       <hr />

       <Stack direction="column">
         <Button variant='contained' color='info' size='small'>submit</Button>
         <Button variant='contained' color='info' size='medium'>submit</Button>
         <Button variant='contained' color='info' size='large'>submit</Button>
       </Stack>
     */}
    
    </div>
  )
}

export default Demo
