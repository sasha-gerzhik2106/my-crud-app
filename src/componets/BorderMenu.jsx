import {data} from '../data'




export default function BorderMenu(){
    return(
            <ul>
                {data.map((item, index)=> (
                    <li key={index}>
                        <button onClick={item.action}>{item.label}</button>
                    </li>))}
            </ul>
    )
}