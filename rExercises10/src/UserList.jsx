

function UserList (props){

    return(
        <div>
            <h1>User list</h1>

            <ul>
               { props.users.map((user) => (
                <li key={user.id}> 
                <h2>{user.name}</h2> <p>{user.email}</p>

                </li>
                    
                ))}
            </ul>

        </div>
    )
}

export default UserList