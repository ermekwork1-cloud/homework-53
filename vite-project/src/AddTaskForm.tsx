import {type ChangeEventHandler, type MouseEventHandler} from 'react';

interface addTaskFormProps {
    onChange: ChangeEventHandler<HTMLInputElement>;
    value: string;
    addClick: MouseEventHandler

}

const AddTaskForm = ({onChange, value, addClick}: addTaskFormProps) => {
    return (
        <div>
            <input type="text" className={'input'} onChange={onChange} value={value}/>
            <button className={'buttonAdd'} onClick={addClick}>Add</button>
        </div>
    );
};

export default AddTaskForm;