// const Usercard =(probs)=>{
//     console.log(probs)
//     return(
//         <>
//         <h1>Name : {probs.Username}</h1>
//         <span> Email :{probs.email}</span>
//         </>
//     )
// }

// export default Usercard


const Usercard =({Username, email, role})=>{
    return(
        <>
        <h1>Name : {Username}</h1>
        <span> Email :{email}</span> <br></br>
        <span> role :{role}</span>
        </>
    )
}

export default Usercard