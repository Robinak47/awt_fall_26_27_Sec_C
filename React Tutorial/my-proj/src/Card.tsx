import './App.css'
import type { cardVal } from './Home'


interface cardProp {
    obj: cardVal,
}

export default function Card({ obj }: cardProp) {
    return (
        <div className='myCard'>
            <span>{obj.name}</span>
            <span>{obj.designation}</span>
            <span>{obj.organisation}</span>
        </div>
    )
}