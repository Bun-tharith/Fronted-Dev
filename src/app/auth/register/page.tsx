export default function RrgisterPage(){
    const RegisterHandler = async () => {
        const response = await fetch('http://localhost:3000/api/register')
        console.log(`==>response` , response)
        return response ;
    }
    RegisterHandler().then(data => console.log(data))
    return(
        <div>
            <button>
                register
            </button>
        </div>
    )
}