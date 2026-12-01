import { useNavigate } from 'react-router-dom'
import Buttons from './Buttons'

export default function ErrorPage() {
    const navigate = useNavigate()

    function backToHome() {
        navigate('/')
    }

    return (
        <div className='text-center mt-4'>
            <h2 className='text-[25px] font-bold'>404 Not found!</h2>
            <h2 className='text-[18px] text-gray-800 mt-2 mb-2'>You are trying to visit unavailable page!</h2>
            <Buttons texts={"Back to Home"} methods={backToHome} />
        </div>
    )
}
