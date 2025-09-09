

import "./CardList.scss"

const CardList = ({users, handelDelet}) => {
  return (
    <div className='cardList'>
      {users.map((user) => {
        return(
            <div className="cardList-card" key={user.id}>


                <p className="cardList-card-text"> first name :
                    <span className="cardList-card-text-sp"> { user.firstName}</span>
                </p>


                <p className="cardList-card-text"> last name :
                    <span className="cardList-card-text-sp"> {user.lastName}</span>
                </p>


                <p className="cardList-card-text"> adress :
                    <span className="cardList-card-text-sp"> {user.adress}</span>
                </p>


                <p className="cardList-card-text"> number :
                    <span className="cardList-card-text-sp"> {user.number}</span>
                </p>


                <button className="card-btn btn" onClick={() => handelDelet(user.id)}>delet</button>


            </div>
        )
      })}
    </div>
  )
}

export default CardList
