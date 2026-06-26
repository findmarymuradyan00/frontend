import { useRef } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { selectFilter, setCurrentFilter } from "./usersSlice"
import { filters } from "./types"
import styles from "./Users.module.css"
 
type criterias ="male" | "all" |"female"
export const FilterUsers = () => {
  const selectedFIlter = useAppSelector(selectFilter)
  const dispatch = useAppDispatch()
  const filters = useRef<filters[]>(["all", "male", "female"])

  
  return (
    <div className={styles.filterBar}>
      filter by <strong>{selectedFIlter}</strong>
      {filters.current.map((criteria, index) => (
        <button key={index} className={`${styles.filterBtn} ${criteria === selectedFIlter ? styles.activeBtn : ""}`} onClick={()=>dispatch(setCurrentFilter(criteria))}>
            {criteria}
        </button>
      ))}
    </div>
  )
}
