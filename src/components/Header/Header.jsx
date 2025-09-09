import "./Header.scss"


const Header = ({usersLength}) => {
  return (
    <div className="header">
        <div className="header-contents container">
            <h1 className="header-logo">CUser</h1>
            <h3 className="header-note">{usersLength > 0 ? `you've ${usersLength} users` : `you've not users yet`}</h3>
        </div>
    </div>
  )
}

export default Header
