import {NavLink} from 'react-router-dom'
import { menu } from '../../Utlis/Data'

const HeaderComponent = () => {
  return (
    <div className='flex justify-evenly bg-blue-500 p-3'>
      {
        menu.map((links) => {
          return (
            <div>
            <NavLink  to={links.path}  >{links.name}</NavLink>
            </div>
          )
        })
      }



    </div>
  )
}

export default HeaderComponent
