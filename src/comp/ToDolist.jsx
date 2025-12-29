import { useState,useEffect } from "react";
function ToDolist() {
    const [list, setList] = useState(()=>{
        const saved=localStorage.getItem("myReactTasks");
        if(saved){
            return JSON.parse(saved);
        }
        else{
            return [];
        }
    });
    useEffect(()=>{
        localStorage.setItem("myReactTasks",JSON.stringify(list));
    },[list]);
    const [task, setTask] = useState("");
    function addTask() {
        if (task !== "") {
            setList([...list, task]);
            setTask("");
        }
    }
    function deleteTask(indexToDelete) {
        const newList = list.filter((_, index) => index !== indexToDelete);
        setList(newList);
    }
    return (
        <>
            <div style={{ marginBottom: '20px' }}>
                <h1>To-Do List</h1>
                <input type="text" value={task} placeholder="Enter a task..." onChange={(e) => setTask(e.target.value)} style={{ padding: '10px', fontSize: '1rem' }} />
                <button type="button" onClick={addTask} style={{ padding: '10px 20px', fontSize: '1rem', marginLeft: '5px', background: '#2ecc71', border: 'none', cursor: 'pointer' }}>Add</button>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, width: '300px' }}>
                {list.map((item, index) => (
                    <li key={index} style={{
                        background: '#333',
                        margin: '5px',
                        padding: '10px',
                        borderRadius: '5px',
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'space-between',
                        color:'white'
                    }}>
                        <span>{item}</span>
                        <button onClick={()=>deleteTask(index)} style={{background: 'red', border: 'none', color: 'white', cursor: 'pointer', borderRadius: '3px'}}>X</button>
                    </li>
                ))}
            </ul>
        </>
    )
}
export default ToDolist;