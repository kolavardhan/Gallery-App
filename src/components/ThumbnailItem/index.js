import './index.css'

const ThumbnailItem = props => {
  const {data, onClickChangeImg, isActive} = props
  const {thumbnailUrl, thumbnailAltText} = data
  const thumbnailImgClass = isActive ? '' : 'inactive'
  const onClickImg = () => {
    onClickChangeImg(data)
  }
  return (
    <li className="tb-item">
      <button type="button" className="tb-btn" onClick={onClickImg}>
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={thumbnailImgClass}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
