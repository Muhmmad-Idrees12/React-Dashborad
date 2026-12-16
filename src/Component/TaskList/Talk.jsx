import AcceptedTask from "./AcceptedTask"
import CompleteTask from "./CompleteTask"
import FailedTask from "./FailedTask"
import NewTask from "./NewTask"


const Talk = ({data}) => {
  return (
    <div id="Task" className="grid gap-4 sm:grid-cols-2">
        {data.tasks.map((elem,idx)=>{
          if (elem.active) {
            return <AcceptedTask key={idx} data={elem} />
          }

          if (elem.newTask) {
            return <NewTask key={idx} data={elem} />
          }
          if(elem.completed){
            return <CompleteTask key={idx} data={elem}/>
          }
          if(elem.failed){
            return <FailedTask key={idx} data={elem}/>
          }
        }
      
      
      
      
      )
        }

       
      
       
         
    </div>
  )
}

export default Talk
