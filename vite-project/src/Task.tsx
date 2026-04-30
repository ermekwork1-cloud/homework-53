import {type  MouseEventHandler} from 'react';

interface TaskProps {
    text: string;
    removeClick:MouseEventHandler;
}

const Task = ({text, removeClick,}:TaskProps) => {
    return (
        <div>
            <div className={'divTask'}>
                <p>{text}</p>
                <button className={'btnDelete'} onClick={removeClick}>Удалить</button>
            </div>
        </div>
    );
};

export default Task;