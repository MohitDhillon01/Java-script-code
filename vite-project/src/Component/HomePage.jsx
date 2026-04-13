import react from "react";

function HomePage() {
    const loggedIn = true;
    // if (loggedIn) {
    //     return (
    //         <button>Logout</button>
    //     );
    // } else {
    //     return (
    //         <button>Login</button>      

    //     );
    // }
    return (
        <div>
            {loggedIn ? <button>Logout</button> : <button>Login</button>}
        </div>
    );
}

export default HomePage;