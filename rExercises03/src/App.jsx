import Usercard from './Usercard'

function App(){
  //  const Username = "abdi";
  //  const email = "abdi2gmail,com";
  return(
    <>
    <>
      <Usercard 
      Username= {"Axmed"} 
      email={"axmed34@gmail.com"}
      role = {"admin"}/>
      </>


      <>
      <Usercard 
      Username= {"Cali"} 
      email={"Cali89@gmail.com"}
      role= {"Teacher"}/>
      </>

       <>
      <Usercard 
      Username= {"Siciid"} 
      email={"Siciid@gmail.com"}
        role= {"Finnace"}/>
      </>

    </>

    
  )
}

export default App