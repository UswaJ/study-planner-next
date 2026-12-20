import tasks from '../../data/tasks.json';
import TaskSearch from '../../components/TaskSearch';
export default function Tasks() {return <><h1>Study tasks</h1><p>Search the catalogue and open a topic to learn more.</p><TaskSearch tasks={tasks}/></>}
