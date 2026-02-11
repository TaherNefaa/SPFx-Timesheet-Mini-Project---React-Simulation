import * as React from 'react';
import styles from './TimeList.module.scss';
import { ITimeListProps } from './ITimeListProps';


const TimeList: React.FC<ITimeListProps> = (props) => {
    
   
    return (
        <div className={styles.timeList}>
            <h3>Time List</h3>
            <ul>
                {props.entries.map((e, i) => (
                    <li key={i}>{e.date} : {e.hours} h</li>
                ))}
            </ul>
        </div>
    );
};

export default TimeList;
