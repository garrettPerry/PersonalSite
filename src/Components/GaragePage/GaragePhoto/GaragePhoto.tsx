import './GaragePhotoStyle.css'
import miata1 from '../../../Assets/Photos/miot1.jpg'



function GaragePhoto() {
return (
    <div className='panel GaragePhoto'> 
        
        <div className="photo1">
            <img src={miata1}/>
        </div>
        <div className="photo2">
            <img src={miata1}/>
        </div>
        <div className="photo3">
            <img src={miata1}/>
        </div>
        <div className="photo4">
            <img src={miata1}/>
        </div>

    </div>

    )
}

export default GaragePhoto