import { useState } from "react"
import "./FormList.scss"
import {v4 as uuidv4} from "uuid"


const FormList = ({getValue}) => {

    const [users, setUsers] =useState(
        {
            id: uuidv4(),
            firstName: "",
            lastName: "",
            adress: "",
            number: null,
        }
    )

    const handelSubmit = (e) => {
        e.preventDefault()
        getValue(users);
        
    }

  return (
    <div className="formList">
        <div className="formList-modal">
            <form className="formList-modal-forma" onSubmit={handelSubmit}>

                <h2 className="form-title">create user</h2>

                <label className="formList-modal-forma-lab">
                    <span className="formList-modal-forma-lab-sp">first name:</span>
                    <input onChange={(e)=> setUsers((prev) => {
                        return {...prev, firstName: e.target.value}
                    })} type="text" placeholder="first name" required className="formList-modal-forma-lab-inp" />
                </label>

                <label className="formList-modal-forma-lab">
                    <span className="formList-modal-forma-lab-sp">last name:</span>
                    <input onChange={(e) => setUsers((prev) => {
                        return {...prev, lastName: e.target.value}
                    })} type="text" placeholder="last name" required className="formList-modal-forma-lab-inp" />
                </label>

                <label className="formList-modal-forma-lab">
                    <span className="formList-modal-forma-lab-sp">adress:</span>
                    <input onChange={(e) => setUsers((prev) => {
                        return {...prev, adress: e.target.value}
                    })} type="text" placeholder="adress" required className="formList-modal-forma-lab-inp" />
                </label>

                <label className="formList-modal-forma-lab">
                    <span className="formList-modal-forma-lab-sp">telephone number:</span>
                    <input onChange={(e) => setUsers((prev) => {
                        return {...prev, number: e.target.value}
                        })} type="number" placeholder="telephone number" required className="formList-modal-forma-lab-inp" />
                </label>


                <button className="btn">submit</button>

            </form>
        </div>
      
    </div>
  )
}

export default FormList
