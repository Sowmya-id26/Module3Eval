const { useState } = require("react")

function Login(){
    const [email, setEmail]=useState("")
    const [password, setPassword]=useState("");
    const navigate=useNavige()
    const handelLogin=()=>{
        const user=null;

    
    if (email=="admin@gmail.com" && password=="admin1234"){
        navigate('/AdminDashboard')

    }
    else if(email=="customer@gmail.com" && password=="customer1234"){
        navigate('/CustomerDashboard')

    }
    else{
        alert("Invaild Email or Password")
    }
    localStorage.setItem("user", JSON.stringify(user))
}

    }
    
    return(
        <div>
            <h2>Login</h2>
            <input type="Email"
            placeholder="Enter the email"
            onChange={(e)=>(e.target.value)}
            />
            <input type="password"
            placeholder="Enter the passsword"
            onChange={(e)=>(e.target.value)}/>

            <button onClick={handelLogin}>Login</button>
        </div>


    )
