import './CarSelectStyle.css'
import miataThumbnail from '../../../Assets/AssetPhotos/GaragePhotos/miataDrawing.png'
import miataHover from '../../../Assets/AssetPhotos/GaragePhotos/miataOnHover.png'
import jagThumbnail from '../../../Assets/AssetPhotos/GaragePhotos/jagDrawing.png'
import jagHover from '../../../Assets/AssetPhotos/GaragePhotos/jagOnHover.png'
import tCThumbnail from '../../../Assets/AssetPhotos/GaragePhotos/tCDrawing.png'
import tCHover from '../../../Assets/AssetPhotos/GaragePhotos/tCOnHover.png'


function CarSelect() {
return (
    <div className='panel panel-carSelect' style={{gridArea: "CarSelect"}}>
        <img
            className='miataSelect'
            src={miataThumbnail}
            onMouseEnter={(event) => { event.currentTarget.src = miataHover }}
            onMouseLeave={(event) => { event.currentTarget.src = miataThumbnail }}
        />
        <img
            className='jagSelect'
            src={jagThumbnail}
            onMouseEnter={(event) => { event.currentTarget.src = jagHover }}
            onMouseLeave={(event) => { event.currentTarget.src = jagThumbnail }}
        />
        <img
            className='tCSelect'
            src={tCThumbnail}
            onMouseEnter={(event) => { event.currentTarget.src = tCHover }}
            onMouseLeave={(event) => { event.currentTarget.src = tCThumbnail }}
        />
    </div>


    )
}

export default CarSelect