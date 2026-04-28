import React from 'react';

interface TaskProps {
    text: string;
}

const Task = ({text}:TaskProps) => {
    return (
        <div>
            <div className={'divTask'}>
                <p>{text}</p>
                <button className={'btnDelete'}>Удалить</button>
            </div>
        </div>
    );
};

export default Task;