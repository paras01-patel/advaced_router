function About(){
    return(
        <div className="flex  bg-blue-400 gap-250 ">
            <h1 className="text-4xl font-bold " >Cybrom</h1>
            <div className="flex justify-center-safe gap-10 text-2xl font-medium"> 
                <link to="/About">About    </link>
                <link to="/">Home          </link>
                <link to="/Contact">Contact</link>
            </div>
        </div>

    )
}
export default About